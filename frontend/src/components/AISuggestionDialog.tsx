import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

type Props = {
  open: boolean;
  initialText?: string; // Initial text to populate the text field
  onAccept: (text: string) => void; // Callback when the "Accept" button is clicked
  onDiscard: () => void; // Callback when the "Discard" button is clicked
};

export default function AISuggestionDialog({
  open,
  initialText = "",
  onAccept,
  onDiscard,
}: Props) {
  const { t } = useTranslation();
  const [text, setText] = React.useState(initialText);

  React.useEffect(() => setText(initialText), [initialText]);

  return (
    <Dialog
      open={open}
      aria-labelledby="ai-suggestion-title"
      fullWidth
      maxWidth="md"
    >
      <DialogTitle id="ai-suggestion-title">{t("aiSuggestion")}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            multiline
            minRows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label={t("aiSuggestion")}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => onAccept(text)} // Passes the current text to the `onAccept` callback
          variant="contained"
        >
          {t("accept")}
        </Button>
        <Button
         onClick={onDiscard} // Calls the `onDiscard` callback
         color="error">
          {t("discard")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
