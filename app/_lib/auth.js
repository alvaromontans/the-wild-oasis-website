import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { createGuest, getGuest } from "./data-service";

const authConfig = {
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],

  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },

    async signIn({ user }) {
      try {
        let existingGuest = await getGuest(user.email);

        if (!existingGuest) {
          await createGuest({
            email: user.email,
            full_name: user.name,
          });

          existingGuest = await getGuest(user.email);
        }

        return true;
      } catch (e) {
        console.error("signIn error:", e);
        return false;
      }
    },

    async jwt({ token, user }) {
      if (user) {
        const guest = await getGuest(user.email);
        token.guestId = guest?.id;
      }
      return token;
    }
    ,

    async session({ session }) {
      const guest = await getGuest(session.user.email);

      session.user.guestId = guest?.id ?? null;

      return session;
    }
  },

  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authConfig);
