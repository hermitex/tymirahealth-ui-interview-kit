import React from 'react';
import { organizations } from '../../../lib/constants/ogranizations';
import Organization from './Organization';

const Organizations = () => {
  return (
    <div>
      <div className="font-bold">Organization</div>
      <div className="">
        {organizations.map((organization) => (
          <React.Fragment key={organization.id}>
            <Organization organization={organization} />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Organizations;
