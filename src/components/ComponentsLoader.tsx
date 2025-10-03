import { type ComponentType, type JSX, Suspense } from "react";
import SuspenseFallback from "./SuspenseFallback";

type ComponentSuspenseFunction = <P = void>(
  argument: ComponentType<P extends object ? object : unknown>
) => (props: P | undefined) => JSX.Element;

const ComponentSuspense: ComponentSuspenseFunction =
  <P,>(Component: ComponentType<P extends object ? object : unknown>) =>
  (props: P | undefined) => {
    return (
      <Suspense fallback={<SuspenseFallback />}>
        <Component {...props} />
      </Suspense>
    );
  };

const ComponentsLoader = <P,>(Component: ComponentType<P extends object ? object : unknown>) =>
  ComponentSuspense(Component);

export default ComponentsLoader;
