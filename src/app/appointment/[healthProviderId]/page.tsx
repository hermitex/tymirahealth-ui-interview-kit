import ErrorBoundary from '@/components/commons/ErrorBoundary';
import Appointment from '@/components/pages/Appointment';

const AppointmentPage = ({
  params: { healthProviderId },
}: {
  params: { healthProviderId: string };
}) => {
  return (
    <ErrorBoundary>
      <Appointment healthProviderId={healthProviderId} />
    </ErrorBoundary>
  );
};

export default AppointmentPage;
