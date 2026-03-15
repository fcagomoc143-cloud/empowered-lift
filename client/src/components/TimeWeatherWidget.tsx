import React, { useState, useEffect } from 'react';
import { useSpring, animated } from 'react-spring';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning, 
  CloudDrizzle, Wind, CloudFog, Thermometer, Shirt
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';

// Weather types with their respective icons
const weatherIcons = {
  clear: Sun,
  clouds: Cloud,
  rain: CloudRain,
  snow: CloudSnow,
  thunderstorm: CloudLightning,
  drizzle: CloudDrizzle,
  wind: Wind,
  fog: CloudFog
};

// Interface for weather data
interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  description: string;
  weatherType: keyof typeof weatherIcons;
  city: string;
  country: string;
}

// Helper function to get clothing suggestion based on temperature and weather conditions
const getClothingSuggestion = (temp: number, weatherType: keyof typeof weatherIcons): string => {
  if (weatherType === 'rain' || weatherType === 'thunderstorm' || weatherType === 'drizzle') {
    return temp < 15 ? "Raincoat, warm clothes" : "Light raincoat or umbrella";
  } else if (weatherType === 'snow') {
    return "Winter coat, warm clothes, boots";
  } else if (temp < 5) {
    return "Heavy coat, hat, gloves, scarf";
  } else if (temp < 15) {
    return "Light jacket or sweater";
  } else if (temp < 22) {
    return "Light layers, t-shirt & cardigan";
  } else if (temp < 28) {
    return "Comfortable clothes, t-shirt";
  } else {
    return "Light clothes, breathable fabrics";
  }
};

interface TimeWeatherWidgetProps {
  className?: string;
}

const TimeWeatherWidget: React.FC<TimeWeatherWidgetProps> = ({ className }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { toast } = useToast();

  // Animated number props for temperature
  const tempProps = useSpring({
    temp: weather?.temp || 0,
    from: { temp: 0 },
    config: { tension: 120, friction: 14 }
  });

  // Date animations
  const dateProps = useSpring({
    opacity: 1,
    transform: 'translateY(0)',
    from: { opacity: 0, transform: 'translateY(10px)' },
    config: { tension: 180, friction: 12 }
  });

  // Time animations
  const timeProps = useSpring({
    opacity: 1,
    transform: 'scale(1)',
    from: { opacity: 0, transform: 'scale(0.8)' },
    config: { tension: 200, friction: 12 }
  });

  // Weather icon animation
  const iconProps = useSpring({
    opacity: 1, 
    transform: 'rotate(0deg) scale(1)',
    from: { opacity: 0, transform: 'rotate(-45deg) scale(0.5)' },
    config: { tension: 120, friction: 10 }
  });

  // Update the current time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Fetch weather data on component mount
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        // Check if we can access the user's geolocation
        if ('geolocation' in navigator) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              try {
                // We would normally use OPENWEATHER_API_KEY from environment variables
                // For demo purposes, we're using example data
                
                // This is where you would typically make an API call:
                /*
                const response = await fetch(
                  `https://api.openweathermap.org/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`
                );
                const data = await response.json();
                */
                
                // Example data for demonstration
                const exampleWeatherData: WeatherData = {
                  temp: 24,
                  feels_like: 26,
                  humidity: 65,
                  description: 'Partly cloudy',
                  weatherType: 'clouds',
                  city: 'Your City',
                  country: 'Country'
                };
                
                setWeather(exampleWeatherData);
                setLoading(false);
              } catch (err) {
                console.error("Error fetching weather data:", err);
                setError('Failed to fetch weather data');
                setLoading(false);
                
                toast({
                  title: "Weather data unavailable",
                  description: "We couldn't retrieve the current weather information.",
                  variant: "destructive"
                });
              }
            },
            (err) => {
              console.error("Geolocation error:", err);
              setError('Location access denied');
              setLoading(false);
              
              toast({
                title: "Location access required",
                description: "Please enable location services to see your local weather.",
                variant: "destructive"
              });
            }
          );
        } else {
          setError('Geolocation not supported');
          setLoading(false);
          
          toast({
            title: "Geolocation not supported",
            description: "Your browser doesn't support location services.",
            variant: "destructive"
          });
        }
      } catch (err) {
        console.error("Unexpected error:", err);
        setError('Something went wrong');
        setLoading(false);
      }
    };

    fetchWeather();
  }, [toast]);

  // Determine which weather icon to show
  const WeatherIcon = weather ? weatherIcons[weather.weatherType] : Sun;

  // Format the date strings
  const dateString = format(currentTime, 'EEEE, MMMM d, yyyy');
  const timeString = format(currentTime, 'h:mm a');

  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardContent className="p-3">
        <div className="flex justify-between items-center">
          {/* Date and Time section */}
          <div className="flex flex-col items-start space-y-0">
            <animated.div style={dateProps} className="text-xs text-muted-foreground">
              {dateString}
            </animated.div>
            <animated.div style={timeProps} className="text-xl font-bold tracking-tight">
              {timeString}
            </animated.div>
          </div>

          {/* Weather display section - Compact version */}
          {loading ? (
            <div className="flex items-center h-10">
              <span className="animate-pulse text-xs text-muted-foreground">Loading...</span>
            </div>
          ) : error ? (
            <div className="flex items-center h-10">
              <span className="text-xs text-muted-foreground">{error}</span>
            </div>
          ) : weather ? (
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end">
                <div className="flex items-baseline">
                  <animated.span className="text-lg font-bold">
                    {tempProps.temp.to(n => Math.round(n))}
                  </animated.span>
                  <span className="text-sm">°C</span>
                </div>
                <div className="text-xs text-muted-foreground flex items-center">
                  <span>Feels Like: {Math.round(weather.feels_like)}°</span>
                  <Thermometer className="h-3 w-3 ml-1 text-amber-500" />
                </div>
                <div className="text-xs flex items-center text-muted-foreground mt-0.5">
                  <Shirt className="h-3 w-3 mr-1 text-primary/70" />
                  <span className="truncate max-w-40">{getClothingSuggestion(weather.temp, weather.weatherType)}</span>
                </div>
              </div>
              <animated.div style={iconProps} className="p-1 bg-primary/10 rounded-full">
                <WeatherIcon className="h-5 w-5 text-primary" />
              </animated.div>
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
};

export default TimeWeatherWidget;