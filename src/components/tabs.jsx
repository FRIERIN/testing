import "../styles/Tab.css";

function Tabs() {
  return (
    <div className="tabs">

      <button className="active-tab">
        Booking
      </button>

      <button>
        Occupancy & IAQ
      </button>

      <button>
        Lighting & HVAC
      </button>

    </div>
  );
}

export default Tabs;