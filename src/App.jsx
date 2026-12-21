import UserDetails from "./assignments/ass-one/UserDetails";
import UserSearch from "./assignments/ass-two/UsersSearch";
import Ts1 from "./try-ur-self/Ts1";
import Ts2 from "./try-ur-self/Ts2";
import Ts3 from "./try-ur-self/Ts3";
import Ts4 from "./try-ur-self/Ts4";
import CounterOne from "./try-ur-self/Ts5";
import CounterTwo from "./try-ur-self/Ts6";
import Posts from "./try-ur-self/Ts7";

export default function App() {
  return (
    <>
    <h1>Try ur Self :</h1>
      1- <Ts1 />
      <hr />
      2- <Ts2 />
      <hr />
      3-  <Ts3 />
      <hr />
      4-  <Ts4 />
      <hr />
      5- <CounterOne />
      6- <CounterTwo />
      <hr />
      7- <Posts />
      <hr />
    <h1>assignments : </h1>
    <h3>ass-1 : </h3>
    <UserDetails />
    <hr />
    ass-2 : 
    <UserSearch />
    </>
  );
}
