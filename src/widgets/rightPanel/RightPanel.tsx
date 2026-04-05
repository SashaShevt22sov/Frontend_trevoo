import TooltipTop from "../../shared/ui/tooltip/TooltipTop";
import styles from "./RightPanel.module.css";
import SkeletonBlockServer from "../../features/server/components/skeletonBlockServer/SkeletonBlockServer";

const RightPanel = () => {
  return (
    <div className={styles.containerRightPanel}>
      <div className={styles.centerBlock}>
        <SkeletonBlockServer />
      </div>
    </div>
  );
};

export default RightPanel;
