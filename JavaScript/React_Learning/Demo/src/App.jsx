
import Profile from "./Profile";
import UserSettings from "./UserSettings";
import SettingProvider from "./SettingsContext";
import SearchComponent from "./SearchComponent";
import Timer from "./component/Timer";
import Input from "./component/Input";
import StartTimer from "./component/StartTimer";
import StopWatch from "./component/StopWatch";
function App() {


  return (
    <div>
      
      {/* <SettingProvider>
        <Profile/>
        <UserSettings/>
      </SettingProvider> */}
      <StopWatch/>
      
    </div>
  );
}

export default App;
