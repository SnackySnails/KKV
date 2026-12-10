import { useState } from "react";
import "./App.css";

import {
  CalendarDays,
  Users,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  MapPin,
  Mountain,
  Clock,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
  CardAction,
  CardContent,
} from "../components/ui/card";

function App() {
  const [bookmarked, setBookmarked] = useState(false);

  const handleBookmarkClick = () => {
    setBookmarked((prev) => !prev);
  };

  return (
    <>
      <Card className="w-xs m-auto ">
        <CardHeader>
          <i className="w-fit p-3 bg-black rounded-sm">
            <Mountain size={16} className="text-white" />
          </i>
          <CardAction>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBookmarkClick}
            >
              {bookmarked ? (
                <BookmarkCheck size={16} />
              ) : (
                <Bookmark size={16} />
              )}
            </Button>
          </CardAction>
          <CardTitle>Sunrise Hike</CardTitle>
          <CardDescription>
            An easy 5 km loop to catch the first light over the city. Coffee
            waiting at the top.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-3 align-middle">
              <CalendarDays /> Saturday, Dec 19
            </li>
            <li className="flex items-center gap-3 align-middle">
              <Clock /> 6:30 AM - 9:00 AM
            </li>
            <li className="flex items-center gap-3 align-middle">
              <MapPin /> Twin Peaks Trailhead
            </li>
            <li className="flex items-center gap-3 align-middle">
              <Users /> 12 of 20 spots taken
            </li>
          </ul>
        </CardContent>
        <CardFooter className="flex gap-3 justify-between items-center">
          <Button className="flex-1" variant="outline">Details</Button>
          <Button className="flex-1" variant="default">
            <span>Join Hike</span>
            <ArrowRight color="white" />
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}

export default App;
