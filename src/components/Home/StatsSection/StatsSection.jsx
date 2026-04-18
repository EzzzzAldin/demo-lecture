import StatCard from "../../UI/StatCard/StatCard";
import styles from "./StatsSection.module.css";

function StatsSection() {
  return (
    <section className={`${styles.section} pb-5`}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-4">
            <StatCard
              value={30}
              title="Test1"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
          <div className="col-12 col-md-4">
            <StatCard
              value={80}
              title="Test2"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
          <div className="col-12 col-md-4">
            <StatCard
              value={5}
              title="Test3"
              description="We always provide people a complete solution upon focused of any
            business"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
