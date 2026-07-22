import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Autocomplete,
  CircularProgress,
  Snackbar,
  Alert,
  Fade,
  Stack,
} from "@mui/material";
import type { Dayjs } from "dayjs";
import { generateVoucher } from "../../../services/voucher.service";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { aircraftOptions } from "../../../constant/step";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import axios from "axios";
import SeatResult from "./SeatResult";

type Props = {
    flightData: {
        flightNumber: string;
        date: Dayjs;
    };
    onReset: () => void;
};

export default function Step2GenerateVoucher({ flightData, onReset }: Props) {
    const [crewName, setCrewName] = useState("");
    const [crewId, setCrewId] = useState("");
    const [aircraft, setAircraft] = useState<string | null>(null);
    const [seats, setSeats] = useState<string[]>([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error",
    });


    const isValid =
        crewName.trim() !== "" &&
        crewId.trim() !== "" &&
        aircraft !== null;

    const handleGenerate = async () => {
        if (!isValid) {
            setError(true);
            return;
        }

        try {
            setLoading(true);
            setSeats([]);

            const res = await generateVoucher({
                name: crewName,
                id: crewId,
                flightNumber: flightData.flightNumber.trim(),
                date: flightData.date.format("YYYY-MM-DD"),
                aircraft
            })

            if (res.data.success) {
                setSnackbar({
                    open: true,
                    message: res.message,
                    severity: "success",
                });

                setSeats(res.data.seats);
            } else {
                setSnackbar({
                    open: true,
                    message: res.message,
                    severity: "error",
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
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}
            >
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
                <Typography sx={{
                    fontWeight: "bold"
                }} variant="h6">
                    Generate Voucher
                </Typography>

                <TextField
                    label="Crew Name *"
                    value={crewName}
                    onChange={(e) => setCrewName(e.target.value)}
                    error={error && !crewName}
                    helperText={error && !crewName ? "Required" : ""}
                    fullWidth
                />

                <TextField
                    label="Crew ID *"
                    value={crewId}
                    onChange={(e) => setCrewId(e.target.value)}
                    error={error && !crewId}
                    helperText={error && !crewId ? "Required" : ""}
                    fullWidth
                />

                <TextField
                    label="Flight Number *"
                    value={flightData.flightNumber}
                    fullWidth
                    variant="outlined"
                    slotProps={{
                        input: {
                            readOnly: true,
                        },
                    }}
                />

                <DatePicker
                    label="Flight Date *"
                    value={flightData.date}
                    format="YYYY-MM-DD"
                    slotProps={{
                        textField: {
                            readOnly: true,
                        }
                    }}
                />

                <Autocomplete
                    options={aircraftOptions}
                    value={aircraft}
                    onChange={(_, newValue) => setAircraft(newValue)}
                    renderInput={(params) => (
                    <TextField
                        {...params}
                        label="Aircraft Type *"
                        error={error && !aircraft}
                        helperText={error && !aircraft ? "Required" : ""}
                    />
                    )}
                />

                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ mt: 3, justifyContent: "space-between" }}
                >
                    <Stack direction="row" spacing={2}>
                        <Button color="error" variant="outlined" onClick={onReset}>
                            Reset
                        </Button>
                    </Stack>

                    <Button
                        variant="contained"
                        onClick={handleGenerate}
                        disabled={!isValid || loading}
                    >
                        {loading ? (
                        <CircularProgress size={24} color="inherit" />
                        ) : (
                            "Generate Voucher"
                        )}
                    </Button>
                </Stack>

                <Fade in={seats.length > 0}>
                    <div>
                        <SeatResult seats={seats} />
                    </div>
                </Fade>
            </Box>

        </LocalizationProvider>
    );
}