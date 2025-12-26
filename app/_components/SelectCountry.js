import { getCountries } from "@/app/_lib/data-service";

async function SelectCountry({ defaultCountry, name, id, className }) {
  const countries = await getCountries();

  const sortedCountries = countries.sort((a, b) => {
    const nameA = a.translations?.spa?.common || a.name.common;
    const nameB = b.translations?.spa?.common || b.name.common;
    return nameA.localeCompare(nameB, "es");
  });

  const defaultCountryObj = sortedCountries.find(
    (c) => (c.translations?.spa?.common || c.name.common) === defaultCountry
  );
  const defaultFlag = defaultCountryObj?.flag ?? "";

  return (
    <select
      name={name}
      id={id}
      defaultValue={`${defaultCountry}%${defaultFlag}`}
      className={className}
    >
      <option value="">Selecciona país...</option>
      {sortedCountries.map((c, index) => {
        const countryName = c.translations?.spa?.common || c.name.common;
        return (
          <option
            key={c.cca3 || countryName || index}
            value={`${countryName}%${c.flag}`}
          >
            {countryName}
          </option>
        );
      })}
    </select>
  );
}

export default SelectCountry;

