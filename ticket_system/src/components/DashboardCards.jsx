function Card({ title, count, color, icon }) {
    return (
      <div
        className={`
          bg-white p-5 sm:p-6 rounded-lg shadow
          border-l-4 ${color}
          flex items-center justify-between
        `}
      >
        <div>
          <h3 className="text-sm sm:text-base text-gray-500">
            {title}
          </h3>
          <p className="text-2xl sm:text-3xl font-bold mt-1">
            {count}
          </p>
        </div>
  
        {/* Icon (optional) */}
        {icon && (
          <div className="text-3xl sm:text-4xl text-gray-300">
            {icon}
          </div>
        )}
      </div>
    );
  }
  
  function DashboardCards() {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card
          title="Pending Tickets"
          count="12"
          color="border-yellow-500"
          icon="⏳"
        />
        <Card
          title="Assigned Tickets"
          count="8"
          color="border-blue-500"
          icon="📌"
        />
        <Card
          title="Total Tickets"
          count="20"
          color="border-green-500"
          icon="🎟️"
        />
      </div>
    );
  }
  
  export default DashboardCards;
  