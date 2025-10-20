import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getAISuggestion } from "../services/ai";
import AISuggestionDialog from "./AISuggestionDialog";

type Props = {
  promptBuilder: () => string; // Function to generate the AI prompt
  onAccept: (text: string) => void; // Callback when the suggestion is accepted
};

export default function HelpMeWriteButton({ promptBuilder, onAccept }: Props) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false); // State to track loading status
  const [suggestion, setSuggestion] = useState<string>(""); // State to store AI suggestion
  const [open, setOpen] = useState(false); // State to control the suggestion dialog visibility
  const [errorDialogOpen, setErrorDialogOpen] = useState(false); 
  const [errorMessage, setErrorMessage] = useState<string>(""); 

  const handleClick = async () => {
    try {
      setLoading(true);
      const prompt = promptBuilder();
      const res = await getAISuggestion(prompt);// Call the AI suggestion service
      setSuggestion(res.suggestion || "");
      setOpen(true);
    } catch (e: any) {
      // Try to extract a user-friendly error message from the API response
      let message = t("aiError") + "\n";
      if (e?.response?.data?.error) {
        message = e.response.data.error + "\n";
        if (e.response.data.details) {
          // If details is an object with an error property, append it
          if (
            typeof e.response.data.details === "object" &&
            e.response.data.details.error
          ) {
            const detailsError = e.response.data.details.error;
            if (typeof detailsError === "object" && detailsError.message) {
              // Only show the "message" key as error details
              message += ` ${detailsError.message}`;
            } else if (typeof detailsError === "string") {
              message += ` ${detailsError}`;
            }
          } else if (typeof e.response.data.details === "string") {
            message += ` ${e.response.data.details}`;
          }
        }
      } else if (e?.message) {
        message = e.message;
      }
      setErrorMessage(message); 
      setErrorDialogOpen(true); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     {/* Help Me Write Button */}
      <Button
        onClick={handleClick} // Trigger the AI suggestion process
        startIcon={loading ? <CircularProgress size={16} /> : undefined}
        disabled={loading}
        variant="outlined"
        aria-label={t("helpMeWrite")}
        sx={{ mt: 1 }}
      >
        {t("helpMeWrite")}
      </Button>
       {/* AI Suggestion Dialog */}
      <AISuggestionDialog
        open={open}
        initialText={suggestion} // Pass the AI suggestion as initial text
        onAccept={(text) => {
          onAccept(text); // Pass the accepted text to the parent component
          setOpen(false);
        }}
        onDiscard={() => setOpen(false)} // Close the dialog without saving
      />
      {/* Error Dialog */}
      <Dialog
        open={errorDialogOpen}
        onClose={() => setErrorDialogOpen(false)}
        aria-labelledby="error-dialog-title"
        aria-describedby="error-dialog-description"
      >
        <DialogTitle id="error-dialog-title">{t("error")}</DialogTitle>
        <DialogContent>
          <DialogContentText id="error-dialog-description">
            {errorMessage} {/* Display the error message */}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setErrorDialogOpen(false)} autoFocus>
            {t("ok")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
