import { Calendar } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { healthProviders } from '../../../lib/constants/health-providers';
import { OrganizationType } from '../../../lib/interfaces/organization';
import NothingtoShow from '../../commons/NothingToShow';
import { Label } from '../../ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';

const Organization = ({ organization }: { organization: OrganizationType }) => {
  const [healthProvider, setHealthProvider] = useState<string>();

  return (
    <>
      {organization ? (
        <div>
          <div className="font-bold">{organization?.name}</div>
          <div className="flex flex-col space-y-1.5">
            <div className="flex flex-col">
              <Label className="font-[500] text-[#5E5E5E] text-[14px] required">
                Select Health Provider
              </Label>
              <Select onValueChange={(value) => setHealthProvider(value)}>
                <SelectTrigger className="">
                  <SelectValue placeholder="Health Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Options</SelectLabel>
                    {healthProviders.map((healthProvider) => (
                      <SelectItem
                        value={healthProvider.id}
                        key={`healthProvider-${healthProvider.id}`}
                      >
                        {healthProvider.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Link
                href="/organization"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 text-lg"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Schedule Appointment
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <NothingtoShow
            message="Nothing to show. Check again later"
            withIcon
          />
        </div>
      )}
    </>
  );
};

export default Organization;
