import { useLocation } from "react-router-dom";
import Website from '../features/website/components/Website'

const WebsitePage = () => {
  const { state } = useLocation();

  return (
    <Website profile={state?.profile} />
  )
}

export default WebsitePage