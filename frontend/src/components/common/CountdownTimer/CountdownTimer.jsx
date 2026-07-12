import useCountdown from "../../../hooks/useCountdown";
import "./CountdownTimer.css";

const pad = (num) => String(num).padStart(2, "0");

const CountdownTimer = ({ targetDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="countdown d-flex align-items-center gap-2">
      <div className="countdown-block text-center">
        <span className="countdown-label d-block">Days</span>
        <span className="countdown-value">{pad(days)}</span>
      </div>
      <span className="countdown-colon">:</span>
      <div className="countdown-block text-center">
        <span className="countdown-label d-block">Hours</span>
        <span className="countdown-value">{pad(hours)}</span>
      </div>
      <span className="countdown-colon">:</span>
      <div className="countdown-block text-center">
        <span className="countdown-label d-block">Minutes</span>
        <span className="countdown-value">{pad(minutes)}</span>
      </div>
      <span className="countdown-colon">:</span>
      <div className="countdown-block text-center">
        <span className="countdown-label d-block">Seconds</span>
        <span className="countdown-value">{pad(seconds)}</span>
      </div>
    </div>
  );
};

export default CountdownTimer;