import { CoolOff } from '../components/CoolOff';
import { SettingsPasswordChange } from '../components/SettingsPasswordChange';

export default function SettingsServer() {
  return (
    <div className="bg-tertiary-410 rounded-sm px-4 py-2.5 md:px-8 md:py-5.5">
      <SettingsPasswordChange />
      <CoolOff />
    </div>
  );
}
