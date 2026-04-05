import styles from "./SpinnerLoading.module.css";

interface SpinnerLoadingProps {
  color?: string;
}

const SpinnerLoading = ({ color }: SpinnerLoadingProps) => {
  return (
    <span
      className={styles.containerSpinner}
      style={
        {
          "--spinner-color": color,
        } as React.CSSProperties
      }
    >
      {" "}
    </span>
  );
};

export default SpinnerLoading;
