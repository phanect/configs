// Sample code which violates the rules. Oxlint is expected to report errors in this file.

import { useEffect, useState } from "react";

export const useInvalid = (count: number): number => {
  if (count > 1) {
    return 0;
  }

  const [state] = useState(1);

  useEffect(() => {
    console.log(count);
  }, []);

  return state;
};
