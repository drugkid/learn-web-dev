const ProgressBar = () => {
  return (
    <div className="progress">
      <div className="step done">1</div>
      <div className="line done"></div>
      <div className="step done">2</div>
      <div className="line done"></div>
      <div className="step active">
        3
        <span className="step-text">ВЫБОР ДАТЫ</span>
      </div>
      <div className="line"></div>
      <div className="step">4</div>
      <div className="line"></div>
      <div className="step">5</div>
    </div>
  );
};

export default ProgressBar;