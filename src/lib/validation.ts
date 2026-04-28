export type ContactPayload = {
  name: string;
  email: string;
  phone: string | null;
  propertyId: number | null;
  arrivalDate: string | null;
  departureDate: string | null;
  guests: number | null;
  message: string;
  inquiryType: "rental" | "wedding" | "dossier" | "other";
};

const inquiryTypes = new Set(["rental", "wedding", "dossier", "other"]);

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function optionalDate(value: string) {
  return value === "" ? null : value;
}

export function parseContactForm(formData: FormData): { data?: ContactPayload; errors: string[] } {
  const errors: string[] = [];
  const name = field(formData, "name");
  const email = field(formData, "email");
  const phone = field(formData, "phone") || null;
  const propertyValue = field(formData, "property_id");
  const guestsValue = field(formData, "guests");
  const message = field(formData, "message");
  const inquiryTypeValue = field(formData, "inquiry_type") || "rental";

  if (name.length < 2 || name.length > 120) errors.push("Por favor, introduzca su nombre.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) errors.push("El email no tiene un formato válido.");
  if (message.length < 10 || message.length > 2000) errors.push("El mensaje debe tener al menos 10 caracteres.");
  if (!inquiryTypes.has(inquiryTypeValue)) errors.push("Tipo de consulta no válido.");

  const propertyId = propertyValue ? Number(propertyValue) : null;
  const guests = guestsValue ? Number(guestsValue) : null;

  if (propertyValue && !Number.isInteger(propertyId)) errors.push("Propiedad no válida.");
  if (guestsValue && (guests === null || !Number.isInteger(guests) || guests < 1 || guests > 30)) errors.push("Número de invitados no válido.");

  if (errors.length) return { errors };

  return {
    errors: [],
    data: {
      name,
      email,
      phone,
      propertyId,
      arrivalDate: optionalDate(field(formData, "arrival_date")),
      departureDate: optionalDate(field(formData, "departure_date")),
      guests,
      message,
      inquiryType: inquiryTypeValue as ContactPayload["inquiryType"],
    },
  };
}
