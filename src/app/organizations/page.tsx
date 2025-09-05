import ErrorBoundary from '@/components/commons/ErrorBoundary';
import Organization from '@/components/pages/Organizations';

const OrganizationsPage = () => {
  return (
    <ErrorBoundary>
      <Organization />
    </ErrorBoundary>
  );
};

export default OrganizationsPage;
