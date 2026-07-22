import { useState } from 'react'
import { Box, Paper, Step, StepLabel, Stepper } from '@mui/material';
import { steps } from '../../constant/step';
import Step1CheckFlight from './components/Step1CheckFlight';
import type { Dayjs } from 'dayjs';
import Step2GenerateVoucher from './components/Step2GenerateVoucher';

function VoucherPage() {
    const [activeStep, setActiveStep] = useState(0);
    const [flightData, setFlightData] = useState<{
        flightNumber: string;
        date: Dayjs;
    } | null>(null);

    const handleStep1Success = (data: {
        flightNumber: string;
        date: Dayjs;
    }) => {
        setFlightData(data);
        setActiveStep(1);
    };

    const handleReset = () => {
        setFlightData(null);
        setActiveStep(0);
    };

    return (
        <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 6 }}>
        <Paper sx={{ maxWidth: 500, mx: "auto", p: 4 }}>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
                <Step key={label}>
                <StepLabel>{label}</StepLabel>
                </Step>
            ))}
            </Stepper>

            {activeStep === 0 && (
                <Step1CheckFlight onSuccess={handleStep1Success} />
            )}

            {activeStep === 1 && flightData && (
                <Step2GenerateVoucher 
                    flightData={flightData}
                    onReset={handleReset}
                />
            )}
        </Paper>
        </Box>  
    );
}

export default VoucherPage