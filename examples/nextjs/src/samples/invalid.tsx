// Sample code which violates the rules. Oxlint is expected to report errors in this file.

import { memo, useEffect, useState } from "react";

type Props = {
  count: number;
};

export function InvalidHooks({ count }: Props) {
  if (count > 1) {
    const [state] = useState(1);
    console.log(state);
  }

  useEffect(() => {
    console.log(count);
  }, []);

  return <p>{count}</p>;
}

export function InvalidElements() {
  return (
    // @ts-expect-error -- tsc also reports the unknown property.
    <div class="sample" onClick={() => console.log("clicked")}>
      <img src="/next.svg" />
      <a href="https://example.com" target="_blank">
        click here
      </a>
      <a href="/">Home</a>
      {[1, 2].map((value) => (
        <span>{value}</span>
      ))}
      <p>It's a sample</p>
      <script src="/sample.js" />
    </div>
  );
}

export const WithoutDisplayName = memo(() => <p>sample</p>);
