"use client";

import { useState } from "react";
import { updateGuest } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function UpdateProfileForm({ guest, children }) {
  const [count, setCount] = useState();

  const { full_name, email, nationality, national_ID, country_flag } = guest;

  return (
    <form
      action={updateGuest}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Nombre completo</label>
        <input
          disabled
          defaultValue={full_name}
          name="full_name"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Correo electrónico</label>
        <input
          disabled
          defaultValue={email}
          name="email"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">¿De dónde provienes?</label>
          {country_flag ? (
            <img
              src={country_flag}
              alt="Country flag"
              className="h-5 rounded-sm"
            />
          ) : null}
        </div>

        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="national_ID">DNI</label>
        <input
          defaultValue={national_ID}
          type="password"
          name="national_ID"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <SubmitButton pendingLabel="Updating...">Actualizar perfil</SubmitButton>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
