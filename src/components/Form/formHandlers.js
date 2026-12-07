import axios from "axios"

const sendEmail = async () => {
  // Email path intentionally empty until a server-side sender is wired.
}

function validateEmail(email) {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return re.test(String(email).toLowerCase())
}

const getDynamicFields = form => {
  const dynamicFields = []
  if (form?.delivery === "Adres dostawy") {
    dynamicFields.push(
      { name: "streetDelivery", required: true },
      { name: "cityDelivery", required: true },
      { name: "postcodeDelivery", required: true }
    )
  }
  return dynamicFields
}

export const validateForm = (form, allFields) => {
  const errors = {}

  const fieldsToValidate = [
    ...(Array.isArray(allFields) ? allFields : []),
    ...(Array.isArray(getDynamicFields(form)) ? getDynamicFields(form) : []),
  ]

  fieldsToValidate.forEach(field => {
    const fieldValue = form[field.name]
    const isRequiredAndEmpty =
      field.required && (!fieldValue || fieldValue.trim() === "")
    if (isRequiredAndEmpty) {
      errors[field.name] = "To pole jest wymagane"
    }

    if (field.name === "email" && fieldValue && !validateEmail(fieldValue)) {
      errors[field.name] = "Nieprawidłowy adres e-mail"
    }
  })

  // Walidacja dodatkowa dla adresu dostawy
  if (form.delivery === "Adres dostawy") {
    if (!form.streetDelivery || form.streetDelivery.trim() === "") {
      errors.street = "Ulica jest wymagana"
    }
    if (!form.cityDelivery || form.cityDelivery.trim() === "") {
      errors.city = "Miasto jest wymagane"
    }
    if (!form.postcodeDelivery || form.postcodeDelivery.trim() === "") {
      errors.postcode = "Kod pocztowy jest wymagany"
    }
  }

  return errors
}

export const handleFormSubmit = async (
  event,
  formRef,
  form,
  // emailjsConfig,
  showNotification,
  allFields,
  successMessage,
  apiEndpoint,
  book,
  setForm
) => {
  event.preventDefault()

  try {
    if (!formRef) {
      console.error("Form reference is not available.")
      throw new Error("Form reference is not available.")
    }

    const errors = validateForm(form, allFields)

    if (Object.keys(errors).length > 0) {
      showNotification(
        "Nie wszystkie pola zostały prawidłowo wypełnione",
        "error"
      )
      throw new Error("Validation failed")
    }

    const imageUrl = book?.image?.gatsbyImageData?.images?.fallback?.src || ""

    const formWithAdditionalData = {
      ...form,
      setForm,
      quantity: form.quantity,
      title: book?.title || "Domyślny tytuł",
      title_book: form?.title || "Domyślny tytuł",
      book_image: imageUrl,
      orderNumber: form.orderNumber,
      parcelLocker:
        form.delivery === "Paczkomat"
          ? form.parcelLocker
          : {
              name: "",
              address: {
                city: "",
                province: "",
                post_code: "",
                street: "",
                building_number: "",
                flat_number: "",
              },
            },
      streetDelivery:
        form.delivery === "Adres dostawy" ? form.streetDelivery : "",
      cityDelivery: form.delivery === "Adres dostawy" ? form.cityDelivery : "",
      postcodeDelivery:
        form.delivery === "Adres dostawy" ? form.postcodeDelivery : "",
    }

    // No client Bearer token — Netlify functions attach API_TOKEN server-side.
    const response = await axios.post(apiEndpoint, formWithAdditionalData, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (response.status === 200) {
      showNotification(successMessage, "success")
      await sendEmail(formRef)
      return formWithAdditionalData
    }

    console.error("Błąd API:", response)
    throw new Error("Formularz nie został wysłany")
  } catch (err) {
    console.error("Error during form submission:", err)
    if (err.message !== "Validation failed") {
      showNotification("Nie udało się wysłać formularza.", "error")
    }
    throw err
  }
}
