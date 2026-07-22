import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";

type Props = {
  seats: string[];
};

export default function SeatResult({ seats }: Props) {
  if (!seats || seats.length === 0) return null;

  return (
    <Card sx={{ mt: 3, borderRadius: 3 }}>
      <CardContent>
        <Typography sx={{fontWeight: "bold"}} variant="h6" gutterBottom>
            <AirlineSeatReclineNormalIcon sx={{ mr: 1 }} />
             Generated Seats
        </Typography>

       <Stack
            direction="row"
            spacing={1}
            sx={{
                flexWrap: "wrap",
            }}
        >
          {seats.map((seat) => (
            <Chip
              key={seat}
              label={seat}
              color="primary"
              variant="outlined"
              sx={{ fontWeight: "bold" }}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}