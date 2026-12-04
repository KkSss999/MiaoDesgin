import { createContext, useContext, type ComponentProps } from "react";
import { ArrowRight, Package } from "lucide-react";
import { cx } from "../../cx";

export type PackageChangeType = "major" | "minor" | "patch" | "added" | "removed";

type PackageContextValue = {
  name: string;
  currentVersion?: string;
  newVersion?: string;
  changeType?: PackageChangeType;
};

const PackageContext = createContext<PackageContextValue>({ name: "" });

export type PackageInfoProps = ComponentProps<"div"> & PackageContextValue;

export function PackageInfo({
  name,
  currentVersion,
  newVersion,
  changeType,
  className,
  children,
  ...rest
}: PackageInfoProps) {
  return (
    <PackageContext.Provider value={{ name, currentVersion, newVersion, changeType }}>
      <div {...rest} className={cx("vdc-package-info vdc-solid-2", className)}>
        {children ?? (
          <PackageInfoHeader>
            <PackageInfoName />
            {changeType ? <PackageInfoChangeType /> : null}
          </PackageInfoHeader>
        )}
      </div>
    </PackageContext.Provider>
  );
}

export function PackageInfoHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-package-info-header", className)} />;
}

export function PackageInfoName({ className, children, ...rest }: ComponentProps<"div">) {
  const { name } = useContext(PackageContext);
  return (
    <div {...rest} className={cx("vdc-package-info-name", className)}>
      <Package aria-hidden="true" />
      <span>{children ?? name}</span>
    </div>
  );
}

export function PackageInfoChangeType({ className, children, ...rest }: ComponentProps<"span">) {
  const { changeType } = useContext(PackageContext);
  return (
    <span {...rest} data-change={changeType} className={cx("vdc-package-info-change", className)}>
      {children ?? changeType}
    </span>
  );
}

export function PackageInfoVersion({ className, children, ...rest }: ComponentProps<"div">) {
  const { currentVersion, newVersion } = useContext(PackageContext);
  return (
    <div {...rest} className={cx("vdc-package-info-version vdc-num", className)}>
      {children ?? (
        <>
          {currentVersion ? <span>{currentVersion}</span> : null}
          {currentVersion && newVersion ? <ArrowRight aria-label="to" role="img" /> : null}
          {newVersion ? <strong>{newVersion}</strong> : null}
        </>
      )}
    </div>
  );
}

export function PackageInfoDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-package-info-description", className)} />;
}

export function PackageInfoContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-package-info-content", className)} />;
}

export function PackageInfoDependencies({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-package-info-dependencies", className)} />;
}

export type PackageInfoDependencyProps = ComponentProps<"div"> & {
  name: string;
  version?: string;
};

export function PackageInfoDependency({
  name,
  version,
  className,
  ...rest
}: PackageInfoDependencyProps) {
  return (
    <div {...rest} className={cx("vdc-package-info-dependency", className)}>
      <span className="vdc-package-info-dependency-name">{name}</span>
      {version ? (
        <span className="vdc-num vdc-package-info-dependency-version">{version}</span>
      ) : null}
    </div>
  );
}
