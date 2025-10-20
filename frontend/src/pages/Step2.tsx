import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button, Stack, MenuItem, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useFormData } from "../context/FormContext";
import { useNavigate } from "react-router-dom";

type FormFields = {
  maritalStatus: string;
  dependents: number | null;
  employmentStatus: string;
  monthlyIncome: number | null;
  housingStatus: string;
};

export default function Step2() {
  const { t ,i18n} = useTranslation();
  const { data, update } = useFormData();
  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
  } = useForm<FormFields>({
    defaultValues: data.family,
    shouldUnregister: false,
  });


  useEffect(() => {
     const currentValues = getValues(); // Get the current form values
     reset(currentValues); // Reset the form with the current values to preserve data
   // reset(data.family);
  }, [data.family, reset,i18n.language]);

  const onSubmit = (values: FormFields) => {
    update("family", values); // Save current form values to context
    navigate("/step-3");
  };

  const handleBack = () => {
    update("family", getValues());
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      aria-label={t("familyFinancialInfo")} // Accessibility label
    >
      <Stack spacing={2}>
        {/* Marital Status and Dependents fields */}
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <Controller
            name="maritalStatus"
            control={control}
            rules={{ required: t("required") as string }}
            render={({ field }) => (
              <TextField
                select
                label={t("maritalStatus")}
                fullWidth
                {...field}
                error={!!errors.maritalStatus}
                helperText={errors.maritalStatus?.message}
              >
                <MenuItem value="single">Single</MenuItem>
                <MenuItem value="married">Married</MenuItem>
                <MenuItem value="widowed">Widowed</MenuItem>
                <MenuItem value="divorced">Divorced</MenuItem>
              </TextField>
            )}
          />
          <TextField
            type="number"
            label={t("dependents")}
            fullWidth
            {...register("dependents", {
              valueAsNumber: true,
              required: t("required") as string,
              min: { value: 0, message: t("dependentsMin") as string },
            })}
            error={!!errors.dependents}
            helperText={errors.dependents?.message}
            inputProps={{
              min: 0, // Prevent negative values
              onInput: (e: React.ChangeEvent<HTMLInputElement>) => {
                if (e.target.value && Number(e.target.value) < 0) {
                  e.target.value = "0";
                }
              },
            }}
          />
        </Stack>
        {/* Employment Status and Monthly Income fields */}
        <Stack direction={{ xs: "column", sm: "row" }}  sx={{ gap: 2 }}>
          <Controller
            name="employmentStatus"
            control={control}
            rules={{ required: t("required") as string }}
            render={({ field }) => (
              <TextField
                select // Dropdown for employment status
                label={t("employmentStatus")}
                fullWidth
                {...field}
                error={!!errors.employmentStatus}
                helperText={errors.employmentStatus?.message}
              >
                <MenuItem value="employed">Employed</MenuItem>
                <MenuItem value="unemployed">Unemployed</MenuItem>
                <MenuItem value="self-employed">Self-Employed</MenuItem>
                <MenuItem value="student">Student</MenuItem>
                <MenuItem value="retired">Retired</MenuItem>
              </TextField>
            )}
          />
          <TextField
            type="number"
            label={t("monthlyIncome")}
            fullWidth
            {...register("monthlyIncome", {
              valueAsNumber: true,
              required: t("required") as string,
              min: { value: 0, message: t("required") as string },
            })}
            error={!!errors.monthlyIncome}
            helperText={errors.monthlyIncome?.message}
          />
        </Stack>
        {/* Housing Status field */}
        <Controller
          name="housingStatus"
          control={control}
          rules={{ required: t("required") as string }}
          render={({ field }) => (
            <TextField
              select
              label={t("housingStatus")}
              fullWidth
              {...field}
              error={!!errors.housingStatus}
              helperText={errors.housingStatus?.message}
            >
              <MenuItem value="owned">Owned</MenuItem>
              <MenuItem value="rented">Rented</MenuItem>
              <MenuItem value="shared">Shared</MenuItem>
              <MenuItem value="temporary">Temporary</MenuItem>
              <MenuItem value="homeless">Homeless</MenuItem>
            </TextField>
          )}
        />
        {/* Navigation buttons */}
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            onClick={handleBack}
            variant="outlined"
            aria-label={t("back")}
          >
            {t("back")}
          </Button>
          <Button type="submit" variant="contained" aria-label={t("next")}>
            {t("next")}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
