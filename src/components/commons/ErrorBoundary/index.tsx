'use client';

import React, { ReactNode } from 'react';
import Link from 'next/link';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ArrowRight } from 'lucide-react';

interface Props {
  children: ReactNode;
}
/**
 * This component renders Error Boundary Page.
 * @returns {ReactNode} A React element that renders Error Boundary Page.
 */
class ErrorBoundary extends React.Component {
  state: { error: object | null; errorInfo: React.ErrorInfo | null };
  appProps: Props;

  constructor(props: Props) {
    super(props);
    this.state = { error: null, errorInfo: null };
    this.appProps = props;
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Catch errors in any components below and re-render with error message
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
    // You can also log error messages to an error reporting service here
  }

  render() {
    if (this?.state?.errorInfo) {
      // Error path
      return (
        <div className="flex flex-col justify-center items-center w-full min-h-[100vh]">
          <iframe
            src="https://lottie.host/embed/d915ba08-66fc-4409-9505-28841ed7e881/6TenOiuc22.lottie"
            className="h-[30vh]"
          ></iframe>
          <div className="font-[600] text-[20px] text-center text-secondary-darker">
            Something Went wrong
          </div>
          <div className="flex justify-center w-[95%] md:w-[50%]">
            <Accordion
              type="single"
              collapsible
              className="border-primary-lighter drop-shadow-lg shadow-lg my-5 px-2 border rounded-md w-full"
            >
              <AccordionItem value="error">
                <AccordionTrigger>
                  <div className="mr-2 px-5 py-2 font-[400] text-[16px] text-center text-primary-lighter">
                    {this?.state?.error && this.state.error.toString()}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="">
                  <div className="h-[200px] overflow-scroll">
                    {this.state.errorInfo.componentStack}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          <div className="flex pt-5">
            <Link
              href="/"
              className="flex justify-center items-center hover:border-[#C52155] bg-[#C52155] hover:bg-transparent px-[18px] py-[12px] border border-transparent rounded-[30px] w-fit h-full font-[700] text-[13px] text-center text-white xl:text-[15px] hover:text-[#C52155] transition duration-1000 cursor-pointer ease-in-out group"
            >
              Back to Safety
              <ArrowRight />
            </Link>
          </div>
        </div>
      );
    }
    // Normally, just render children
    return this.appProps.children;
  }
}

export default ErrorBoundary;
