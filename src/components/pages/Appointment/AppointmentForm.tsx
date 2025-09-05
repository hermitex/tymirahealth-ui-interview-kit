import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';
import InputError from '@/components/ui/helpers/InputError';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useToast } from '@/hooks/use-toast';
import { slotsSchema } from '@/lib/schema/slotsSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { organizations } from '../../../lib/constants/ogranizations';
import { Slot } from '../../../lib/interfaces/slots';

const AppointmentForm = ({
  healthProviderId,
}: {
  healthProviderId: string;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const formMethods = useForm({
    mode: 'onBlur',
    resolver: yupResolver(slotsSchema),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    trigger,
  } = formMethods;

  const onSubmit = async (inputValues: Slot) => {
    const validInputs = await trigger();
    if (validInputs) {
      setIsSubmitting(true);
      const data = {
        data: inputValues,
      };
      axios
        .post(`/v1/slot-generation`, data)
        .then(() => {
          toast({
            title: 'Success',
            description: 'Submit successfull',
          });
          reset();
        })
        .catch(
          (error: { response: { data: { error: { message: string } } } }) => {
            const errorMessage = error?.response?.data?.error?.message || '';
            toast({
              variant: 'destructive',
              title: 'Error',
              description: `Submit failed.\n${errorMessage}`,
            });
          }
        )
        .finally(() => {
          setIsSubmitting(false);
        });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: `Ensure all fields are correctly filled.`,
      });
      return;
    }
  };

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 rounded-lg w-full">
      <div className="2xl:flex bg-white rounded-r-lg 2xl:t-10">
        <Card className="shadow-none pt-10 border-none w-full">
          <Form {...formMethods}>
            <form
              className="items-center gap-4 grid w-full"
              onSubmit={handleSubmit(onSubmit)}
            >
              <CardContent>
                {/* hidden field */}
                <Input
                  id="provider_id"
                  {...register('provider_id')}
                  className="hidden"
                  value={healthProviderId}
                />
                {/* displayed */}
                <div className="flex flex-col space-y-1.5">
                  <Label
                    className="font-[500] text-[#5E5E5E] text-[14px] required"
                    htmlFor="from_date"
                  >
                    From Date
                  </Label>
                  <Input
                    id="from_date"
                    placeholder="From Date"
                    type="date"
                    {...register('from_date')}
                  />
                  <InputError error={errors?.from_date?.message || ''} />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <Label
                    className="font-[500] text-[#5E5E5E] text-[14px] required"
                    htmlFor="to_date"
                  >
                    To Date
                  </Label>
                  <Input
                    id="to_date"
                    type="date"
                    placeholder="To Date"
                    {...register('to_date')}
                  />
                  <InputError error={errors?.to_date?.message || ''} />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <FormField
                    control={control}
                    {...register('organization_id')}
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel className="font-[500] text-[#5E5E5E] text-[14px] required">
                          Select Organization
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          {...field}
                        >
                          <SelectTrigger className="">
                            <SelectValue placeholder="Organization" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel>Options</SelectLabel>
                              {organizations.map((organization) => (
                                <SelectItem
                                  value={organization.id}
                                  key={`organization-${organization.id}`}
                                >
                                  {organization.name}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />
                  <InputError error={errors?.organization_id?.message || ''} />
                </div>
              </CardContent>
              <CardFooter className="flex">
                <Button
                  disabled={isSubmitting}
                  type="submit"
                  className="bg-secondary hover:bg-white border border-secondary rounded-[30px] w-full text-white hover:text-secondary"
                  aria-label="Submit"
                >
                  {isSubmitting ? 'Submiting...' : 'Submit'}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default AppointmentForm;
