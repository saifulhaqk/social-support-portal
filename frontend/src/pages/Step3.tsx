import { useForm } from "react-hook-form";
import { Button, Stack, TextField, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useFormData } from "../context/FormContext";
import { useNavigate } from "react-router-dom";
import HelpMeWriteButton from "../components/HelpMeWriteButton";
import { useEffect } from "react";

type FormFields = {
  currentFinancialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
};

export default function Step3() {
  const { t,i18n } = useTranslation();
  const { data, update } = useFormData();
  const navigate = useNavigate();

  const {
    register, // Register input fields
    handleSubmit, // Handle form submission
    setValue, // Set field values programmatically
    formState: { errors }, // Access form validation errors
    reset,
    getValues
  } = useForm<FormFields>({
    defaultValues: data.situation,
  });
  
  useEffect(() => {
    const currentValues = getValues(); // Get the current form values
     reset(currentValues); // Reset the form with the current values to preserve data
  }, [data.situation, reset,i18n.language]);

  const onSubmit = (values: FormFields) => {
    update("situation", values);
    navigate("/review");
  };

  // Generate prompts for the "Help Me Write" button
  const promptBuilder = (type: "current" | "employment" | "reason") => {
    const intro = `You are assisting a citizen applying for social financial support.`;
    const personal = `Employment: ${
      data.family.employmentStatus || "unspecified"
    }, Income: ${data.family.monthlyIncome ?? "unspecified"}; Dependents: ${
      data.family.dependents ?? "unspecified"
    }.`;

    let request = "";
    if (type === "current") {
      request = `Write a compassionate, clear, first-person paragraph (80-120 words) describing your current financial situation. Avoid sensitive data.`;
    } else if (type === "employment") {
      request = `Write a compassionate, clear, first-person paragraph (80-120 words) describing your employment circumstances. Avoid sensitive data.`;
    } else if (type === "reason") {
      request = `Write a compassionate, clear, first-person paragraph (80-120 words) describing your reason for applying. Avoid sensitive data.`;
    }

    return `${intro} ${personal} ${request}`; // Combine all parts into the final prompt
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      aria-label={t("situationDescriptions")}
    >
      <Stack spacing={5}>
        {/* Current Financial Situation Field */}
        <Stack spacing={0.1}>
          <TextField
            label={t("currentFinancialSituation")}
            multiline
            minRows={4}
            fullWidth
            {...register("currentFinancialSituation", {
              required: t("required") as string, // Validation: required
            })}
            error={!!errors.currentFinancialSituation} // Show error if validation fails
            helperText={errors.currentFinancialSituation?.message} // Display error message
          />
          <Box sx={{ width: "fit-content", alignSelf: "flex-start", mt: 1 }}>
            <HelpMeWriteButton
              promptBuilder={() => promptBuilder("current")} // Generate prompt for current financial situation
              onAccept={(text) =>
                setValue("currentFinancialSituation", text, {
                  shouldValidate: true, // Validate after setting value
                })
              }
            />
          </Box>
        </Stack>
        {/* Employment Circumstances Field */}
        <Stack spacing={0.1}>
          <TextField
            label={t("employmentCircumstances")}
            multiline
            minRows={4}
            fullWidth
            {...register("employmentCircumstances", {
              required: t("required") as string,
            })}
            error={!!errors.employmentCircumstances}
            helperText={errors.employmentCircumstances?.message}
          />
          <Box sx={{ width: "fit-content", alignSelf: "flex-start", mt: 1 }}>
            <HelpMeWriteButton
              promptBuilder={() => promptBuilder("employment")} // Generate prompt for employment circumstances
              onAccept={(text) =>
                setValue("employmentCircumstances", text, {
                  shouldValidate: true,
                })
              }
            />
          </Box>
        </Stack>
        {/* Reason for Applying Field */}
        <Stack spacing={0.1}>
          <TextField
            label={t("reasonForApplying")}
            multiline
            minRows={4}
            fullWidth
            {...register("reasonForApplying", {
              required: t("required") as string,
            })}
            error={!!errors.reasonForApplying}
            helperText={errors.reasonForApplying?.message}
          />
          <Box sx={{ width: "fit-content", alignSelf: "flex-start", mt: 1 }}>
            <HelpMeWriteButton
              promptBuilder={() => promptBuilder("reason")} // Generate prompt for reason for applying
              onAccept={(text) =>
                setValue("reasonForApplying", text, { shouldValidate: true })
              }
            />
          </Box>
        </Stack>
        {/* Navigation Buttons */}
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Button
            onClick={() => navigate("/step-2")} // Navigate to the previous step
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
