import { useState } from "react";
import {
  LocalizationProvider,
  DatePicker,
} from "@mui/x-date-pickers";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs";
import { Dayjs } from "dayjs";
import { Alert, Box, Button, CircularProgress, Snackbar, TextField, Typography } from "@mui/material";
import { checkFlight } from "../../../services/voucher.service";
import axios from "axios";

type Props = { 
  onSuccess: (params: { flightNumber: string, date: Dayjs }) => void; 
};

export default function Step1CheckFlight({ onSuccess }: Props) {
  const [flightNumber, setFlightNumber] = useState("");
  const [date, setDate] = useState<Dayjs | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const isValid = flightNumber.trim() !== "" && date !== null;

  const handleCheck = async () => {
    if (!isValid) {
      setError(true);
      return;
    }

    try {
      setLoading(true);

      const res = await checkFlight({
            flightNumber: flightNumber.trim(),
            date: date?.format("YYYY-MM-DD"),
        })

      if (res.data.exists) {
        setSnackbar({
          open: true,
          message: "Voucher already exists",
          severity: "error",
        });
      } else {
        onSuccess({
          flightNumber,
          date
        });
      }
    } catch (e: unknown) {
      let message = "Something went wrong";

      if (axios.isAxiosError(e)) {
        message =
          e.response?.data?.message ||
          e.message ||
          "API Error";
      } else if (e instanceof Error) {
        message = e.message;
      }

      setSnackbar({
        open: true,
        message,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}>
        <Typography sx={{fontWeight: "bold"}} variant="h6" >
          Check Flight
        </Typography>

        <TextField
          label="Flight Number *"
          value={flightNumber}
          onChange={(e) =>
            setFlightNumber(e.target.value.toUpperCase())
          }
          error={error && !flightNumber}
          helperText={error && !flightNumber ? "Required" : ""}
          fullWidth
        />

        <DatePicker
          label="Flight Date *"
          value={date}
          onChange={(newValue) => setDate(newValue)}
          format="YYYY-MM-DD"
          slotProps={{
            textField: {
              fullWidth: true,
              error: error && !date,
              helperText: error && !date ? "Required" : "",
            },
          }}
        />

        <Button
          variant="contained"
          onClick={handleCheck}
          disabled={!isValid || loading}
          fullWidth
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Check Flight"
          )}
        </Button>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() =>
            setSnackbar({ ...snackbar, open: false })
          }
          anchorOrigin={{horizontal: 'right', vertical: 'top'}}
        >
          <Alert severity={snackbar.severity} variant="filled">
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </LocalizationProvider>
  )
}