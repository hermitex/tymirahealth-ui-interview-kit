import AppointmentForm from './AppointmentForm';

const Appointment = ({ healthProviderId }: { healthProviderId: string }) => {
  return (
    <section className="px-4 py-20">
      <AppointmentForm healthProviderId={healthProviderId} />
    </section>
  );
};

export default Appointment;
