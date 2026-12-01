import avatarSrc from '../assets/Parship.png';

export function Avatar() {
  return (
    <div className="avatar">
      <img src={avatarSrc} alt="" width={96} height={96} decoding="async" />
    </div>
  );
}
