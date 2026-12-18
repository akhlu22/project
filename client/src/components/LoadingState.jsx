export default function LoadingState({ label = 'Finding colleges...' }) {
  return (
    <div className="loading-state" role="status">
      <span className="loading-spinner" />
      <span>{label}</span>
    </div>
  );
}
