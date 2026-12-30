const Shimmer = () => {
  return (
    <div className="shimmer-container">
      {Array(10)
        .fill("")
        .map((_, index) => (
          <div className="shimmer-card" key={index}>
            <div className="shimmer shimmer-img"></div>

            <div className="shimmer shimmer-title"></div>

            <div className="shimmer shimmer-text"></div>

            <div className="shimmer shimmer-text short"></div>
          </div>
        ))}
    </div>
  );
};

export default Shimmer;
