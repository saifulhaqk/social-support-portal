import { useForm } from "react-hook-form";
import { Button, Stack, MenuItem, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useFormData } from "../context/FormContext";
import { useNavigate } from "react-router-dom";
import React from "react";

type FormFields = {
  name: string;
  nationalId: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
};

export default function Step1() {
  const { t,i18n } = useTranslation();
  const { data, update } = useFormData();// Access form data and update function from context
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    watch,
    reset
  } = useForm<FormFields>({
    defaultValues: data.personal,  // Set default values from context
  });

  // Ensure gender value is set when coming back from step 2
  React.useEffect(() => {
    if (data.personal?.gender) {
      setValue("gender", data.personal.gender);
    }
  }, [data.personal?.gender, setValue]);


React.useEffect(() => {
  const currentValues = getValues(); // Get the current form values
  reset(currentValues); 
}, [i18n.language, reset, getValues]);

  const onSubmit = (values: FormFields) => {
    update("personal", values);
    navigate("/step-2");
  };

  // Handle Enter key navigation between input fields
  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent form submission
      const form = e.currentTarget;
      const elements = Array.from(form.elements).filter(
        (el) =>
          el instanceof HTMLElement &&
          (el.tagName === "INPUT" || el.tagName === "SELECT") // Include both input and select elements
      );
      const index = elements.indexOf(e.target as HTMLElement);
      const nextElement = elements[index + 1] as HTMLElement;
      if (nextElement) {
        nextElement.focus(); // Focus on the next input or select field
      }
    }
  };

  const genderValue = watch("gender");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onKeyDown={handleKeyDown} // Add keydown event listener to handle Enter key navigation
      aria-label={t("personalInformation")}
    >
      <Stack spacing={2}>
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <TextField
            label={t("name")}
            fullWidth
            {...register("name", {
              required: t("required") as string,
              pattern: {
                value: /^[A-Za-z\s]+$/,  // Validation: only letters and spaces
                message: t("invalidName") as string, // Error message
              },
            })}
            error={!!errors.name}
            helperText={errors.name?.message} // Display error message
            inputProps={{
              inputMode: "text",
              pattern: "[A-Za-z\\s]+",
              onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[A-Za-z\s]/.test(e.key)) {
                  e.preventDefault();
                }
              },
            }}
          />

          <TextField
            label={t("nationalId")}
            fullWidth
            {...register("nationalId", {
              required: t("required") as string,
              pattern: {
                value: /^[A-Za-z0-9]+$/,
                message: t("invalidNationalId") as string,
              },
              minLength: {
                value: 6,
                message: t("nationalIdMinLength") as string,
              },
              maxLength: {
                value: 20,
                message: t("nationalIdMaxLength") as string,
              },
            })}
            error={!!errors.nationalId}
            helperText={errors.nationalId?.message}
          />
        </Stack>
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <TextField
            type="date"
            label={t("dob")}
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("dob", {
              required: t("required") as string,
              validate: (value) => {
                const selectedDate = new Date(value);
                const today = new Date();
                if (selectedDate >= today) {
                  return t("dobMustBePast") as string; 
                }
                return true;
              },
            })}
            error={!!errors.dob}
            helperText={errors.dob?.message}
          />
          <TextField
            select
            label={t("gender")}
            fullWidth
            {...register("gender", { required: t("required") as string })}
            value={genderValue || ""}
            onChange={(e) =>
              setValue("gender", e.target.value, { shouldValidate: true })
            }
            error={!!errors.gender}
            helperText={errors.gender?.message}
          >
            <MenuItem value="male">{t("male")}</MenuItem>
            <MenuItem value="female">{t("female")}</MenuItem>
            <MenuItem value="other">{t("other")}</MenuItem>
          </TextField>
        </Stack>
         <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
   
        <TextField
          label={t("address")}
          fullWidth
          {...register("address", { required: t("required") as string })}
          error={!!errors.address}
          helperText={errors.address?.message}
        />
         </Stack>
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <TextField
            label={t("city")}
            fullWidth
            {...register("city", { required: t("required") as string })}
            error={!!errors.city}
            helperText={errors.city?.message}
            inputProps={{
              inputMode: "text",
              pattern: "[A-Za-z\\s]+",
              onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[A-Za-z\s]/.test(e.key)) {
                  e.preventDefault(); // Blocks numerical and invalid characters
                }
              },
            }}
          />
          <TextField
            label={t("state")}
            fullWidth
            {...register("state", { required: t("required") as string })}
            error={!!errors.state}
            helperText={errors.state?.message}
            inputProps={{
              inputMode: "text",
              pattern: "[A-Za-z\\s]+",
              onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[A-Za-z\s]/.test(e.key)) {
                  e.preventDefault(); // Blocks numerical and invalid characters
                }
              },
            }}
          />
          <TextField
            label={t("country")}
            fullWidth
            {...register("country", { required: t("required") as string })}
            error={!!errors.country}
            helperText={errors.country?.message}
            inputProps={{
              inputMode: "text",
              pattern: "[A-Za-z\\s]+",
              onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[A-Za-z\s]/.test(e.key)) {
                  e.preventDefault(); // Blocks numerical and invalid characters
                }
              },
            }}
          />
        </Stack>
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <TextField
            label={t("phone")}
            fullWidth
            {...register("phone", {
              required: t("required") as string,
              pattern: {
                value: /^[0-9()+\-\s]{7,20}$/,
                message: t("invalidPhone") as string,
              },
            })}
            error={!!errors.phone}
            helperText={errors.phone?.message}
            inputProps={{
              inputMode: "tel", // Ensures a numeric keypad on mobile devices
              pattern: "[0-9()+\\-\\s]*", // Restricts input to numbers and allowed symbols
              onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[0-9()+\-\s]/.test(e.key)) {
                  e.preventDefault(); // Blocks invalid characters
                }
              },
            }}
          />
          <TextField
            label={t("email")}
            fullWidth
            {...register("email", {
              required: t("required") as string,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t("invalidEmail") as string,
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
        </Stack>
        <Stack direction="row" justifyContent="flex-end">
          <Button type="submit" variant="contained" aria-label={t("next")}>
            {t("next")}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
