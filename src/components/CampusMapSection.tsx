import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Copy,
  Crosshair,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Route as RouteIcon,
  Search,
  X,
} from 'lucide-react';
import { INSTITUTE_INFO } from '../data/courses';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

type CampusKey = 'barishal' | 'barguna';

interface CampusConfig {
  key: CampusKey;
  tabLabel: string;
  title: string;
  addressLabel: string;
  searchQuery: string;
  fallbackQuery: string;
}

const CAMPUSES: Record<CampusKey, CampusConfig> = {
  barishal: {
    key: 'barishal',
    tabLabel: 'Barishal Campus',
    title: `${INSTITUTE_INFO.name} — Barishal`,
    addressLabel: INSTITUTE_INFO.addressDisplay,
    searchQuery: INSTITUTE_INFO.addressSearchQuery,
    fallbackQuery: INSTITUTE_INFO.fallbackSearchQuery,
  },
  barguna: {
    key: 'barguna',
    tabLabel: 'Barguna Main Campus',
    title: `${INSTITUTE_INFO.name} — Barguna`,
    addressLabel: 'Barguna, Bangladesh (Estd. 2017 Main Campus)',
    searchQuery: INSTITUTE_INFO.bargunaSearchQuery,
    fallbackQuery: INSTITUTE_INFO.bargunaFallbackQuery,
  },
};

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

interface OriginOption {
  label: string;
  lat: number;
  lng: number;
}

interface RouteSummary {
  distanceMeters: number;
  durationMillis: number;
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? `${err.name} ${err.message}` : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('429') ||
    text.includes('QuotaExceeded')
  );
}

function serializeLatLng(pt: { lat: number; lng: number } | null): string {
  if (!pt) return '';
  return `${pt.lat.toFixed(6)},${pt.lng.toFixed(6)}`;
}

function CampusCameraSync({ campus }: { campus: ResolvedPlace }) {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: campus.lat, lng: campus.lng });
    map.setZoom(16);
  }, [map, campus.lat, campus.lng]);
  return null;
}

function CampusRouteLayer({
  origin,
  destination,
  travelMode,
  onRouteResult,
  onRouteError,
  onRouteLoading,
}: {
  origin: OriginOption | null;
  destination: ResolvedPlace;
  travelMode: 'DRIVING' | 'WALKING';
  onRouteResult: (summary: RouteSummary | null) => void;
  onRouteError: (message: string | null) => void;
  onRouteLoading: (loading: boolean) => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;
  } | null>(null);

  const onRouteResultRef = useRef(onRouteResult);
  const onRouteErrorRef = useRef(onRouteError);
  const onRouteLoadingRef = useRef(onRouteLoading);
  const originRef = useRef(origin);
  const destinationRef = useRef(destination);

  useEffect(() => {
    onRouteResultRef.current = onRouteResult;
    onRouteErrorRef.current = onRouteError;
    onRouteLoadingRef.current = onRouteLoading;
    originRef.current = origin;
    destinationRef.current = destination;
  });

  const originKey = serializeLatLng(origin);
  const destinationKey = serializeLatLng(destination);

  useEffect(() => {
    if (!originKey || !destinationKey) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      onRouteResultRef.current(null);
      onRouteErrorRef.current(null);
      onRouteLoadingRef.current(false);
      return;
    }

    if (!routesLib || !map || !originRef.current) return;

    const requestKey = `${originKey}->${destinationKey}:${travelMode}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise: ReturnType<typeof google.maps.routes.Route.computeRoutes>;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      activePromise = routesLib.Route.computeRoutes({
        origin: { lat: originRef.current.lat, lng: originRef.current.lng },
        destination: { lat: destinationRef.current.lat, lng: destinationRef.current.lng },
        travelMode,
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      });
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    onRouteErrorRef.current(null);
    onRouteLoadingRef.current(true);

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;
        onRouteLoadingRef.current(false);

        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onRouteResultRef.current(null);
          onRouteErrorRef.current('No direct route found between those points.');
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: '#0284c7',
            strokeWeight: 6,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 60);
        }

        onRouteResultRef.current({
          distanceMeters: primaryRoute.distanceMeters ?? 0,
          durationMillis: primaryRoute.durationMillis ?? 0,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;
        onRouteLoadingRef.current(false);
        onRouteResultRef.current(null);

        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onRouteErrorRef.current(
            'Google Maps routing quota reached. Use the external map link below.'
          );
          return;
        }
        onRouteErrorRef.current('Unable to calculate a live route right now.');
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, destinationKey, travelMode]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  return null;
}

function CampusMarker({ campus, config }: { campus: ResolvedPlace; config: CampusConfig }) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: campus.lat, lng: campus.lng }}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={config.title}
      >
        <Pin background="#0284c7" borderColor="#0369a1" glyphColor="#ffffff" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-slate-900">
            <p className="font-bold text-sm leading-snug">{config.title}</p>
            <p className="text-xs text-slate-600 mt-1">{config.addressLabel}</p>
            {campus.formattedAddress && (
              <p className="text-[11px] text-slate-500 mt-1">{campus.formattedAddress}</p>
            )}
            <p className="text-[11px] text-slate-500 mt-1.5">{INSTITUTE_INFO.officeHours}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function LiveMapPanel({ activeCampusKey }: { activeCampusKey: CampusKey }) {
  const config = CAMPUSES[activeCampusKey];
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const cacheRef = useRef<Record<string, ResolvedPlace>>({});
  const [campus, setCampus] = useState<ResolvedPlace | null>(null);
  const [campusError, setCampusError] = useState<string | null>(null);
  const [campusLoading, setCampusLoading] = useState(true);

  const [originInput, setOriginInput] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [origin, setOrigin] = useState<OriginOption | null>(null);
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'WALKING'>('DRIVING');
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const lastAutoQueryRef = useRef('');

  useEffect(() => {
    if (!placesLib) return;
    const cached = cacheRef.current[activeCampusKey];
    if (cached) {
      setCampus(cached);
      setCampusError(null);
      setCampusLoading(false);
      return;
    }

    let cancelled = false;
    async function resolveCampus() {
      if (!placesLib) return;
      setCampusLoading(true);
      setCampusError(null);
      try {
        const primary = await placesLib.Place.searchByText({
          textQuery: config.searchQuery,
          fields: ['id', 'displayName', 'formattedAddress', 'location'],
          language: 'en',
          region: 'BD',
          maxResultCount: 1,
        });

        let found = primary.places?.[0];
        if (!found?.location) {
          const fallback = await placesLib.Place.searchByText({
            textQuery: config.fallbackQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location'],
            language: 'en',
            region: 'BD',
            maxResultCount: 1,
          });
          found = fallback.places?.[0];
        }

        if (cancelled) return;
        if (found?.location) {
          const resolved: ResolvedPlace = {
            lat: found.location.lat(),
            lng: found.location.lng(),
            displayName: found.displayName ?? config.title,
            formattedAddress: found.formattedAddress ?? config.addressLabel,
          };
          cacheRef.current[activeCampusKey] = resolved;
          setCampus(resolved);
        } else {
          setCampusError('Could not locate this campus address automatically.');
        }
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setCampusError('Live map lookup is temporarily unavailable.');
      } finally {
        if (!cancelled) setCampusLoading(false);
      }
    }

    resolveCampus();
    return () => {
      cancelled = true;
    };
  }, [placesLib, activeCampusKey, config.searchQuery, config.fallbackQuery, config.title, config.addressLabel]);

  useEffect(() => {
    if (!placesLib || !showSuggestions) return;
    const trimmed = originInput.trim();
    if (trimmed.length < 3 || trimmed === lastAutoQueryRef.current) {
      if (trimmed.length < 3) setSuggestions([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
        }
        lastAutoQueryRef.current = trimmed;
        const { suggestions: nextSuggestions } =
          await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            sessionToken: sessionTokenRef.current,
            includedRegionCodes: ['bd'],
            language: 'en',
          });
        setSuggestions(nextSuggestions ?? []);
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSuggestions([]);
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [placesLib, originInput, showSuggestions]);

  const handleSelectSuggestion = async (
    suggestion: google.maps.places.AutocompleteSuggestion
  ) => {
    const prediction = suggestion.placePrediction;
    if (!prediction) return;
    setShowSuggestions(false);
    setGeoError(null);
    setOriginInput(prediction.text.text);

    try {
      const place = prediction.toPlace();
      await place.fetchFields({ fields: ['location', 'displayName', 'formattedAddress'] });
      sessionTokenRef.current = null;
      if (place.location) {
        setOrigin({
          label: place.displayName ?? prediction.text.text,
          lat: place.location.lat(),
          lng: place.location.lng(),
        });
      }
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setRouteError('Unable to fetch coordinates for that starting point.');
    }
  };

  const handleUseMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setGeoError('Geolocation is not supported in this browser.');
      return;
    }
    setGeoLoading(true);
    setGeoError(null);
    setRouteError(null);
    setShowSuggestions(false);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeoLoading(false);
        setOrigin({
          label: 'Your current location',
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setOriginInput('Your current location');
      },
      () => {
        setGeoLoading(false);
        setGeoError('Location permission denied. Type a landmark instead.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const clearOrigin = () => {
    setOrigin(null);
    setOriginInput('');
    setSuggestions([]);
    setShowSuggestions(false);
    setRouteSummary(null);
    setRouteError(null);
    setGeoError(null);
    lastAutoQueryRef.current = '';
  };

  const externalDirectionsUrl =
    origin && campus
      ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
          `${origin.lat},${origin.lng}`
        )}&destination=${encodeURIComponent(`${campus.lat},${campus.lng}`)}&travelmode=${
          travelMode === 'WALKING' ? 'walking' : 'driving'
        }`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.searchQuery)}`;

  return (
    <div className="flex flex-col h-full">
      {/* Live Map */}
      <div className="min-h-[340px] flex-1 bg-slate-100 rounded-t-2xl overflow-hidden relative">
        {loadingStatus === APILoadingStatus.FAILED ||
        loadingStatus === APILoadingStatus.AUTH_FAILURE ||
        campusError ? (
          <div className="h-full min-h-[340px] p-8 flex flex-col items-center justify-center text-center bg-white">
            <MapPin className="h-8 w-8 text-[#0093e0] mb-3" />
            <h3 className="text-lg font-bold text-slate-900">{config.title}</h3>
            <p className="mt-1 text-sm text-slate-600">{config.addressLabel}</p>
            <p className="mt-2 text-xs text-slate-500">
              {campusError ?? 'Interactive map could not be loaded right now.'}
            </p>
            <a
              href={externalDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-5 py-2.5 bg-[#04a9ff] text-white text-sm font-semibold rounded-lg hover:bg-[#0093e0] inline-flex items-center gap-2"
            >
              Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : campusLoading || !campus ? (
          <div className="h-full min-h-[340px] flex items-center justify-center text-sm text-slate-600">
            Loading live map for {config.tabLabel}...
          </div>
        ) : (
          <div className="w-full h-full min-h-[340px]">
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={{ lat: campus.lat, lng: campus.lng }}
              defaultZoom={16}
              gestureHandling="greedy"
              streetViewControl={false}
              mapTypeControl={true}
              fullscreenControl={true}
              internalUsageAttributionIds={ATTRIBUTION_IDS}
              style={{ width: '100%', height: '100%', minHeight: '340px' }}
            >
              <CampusCameraSync campus={campus} />
              <CampusMarker campus={campus} config={config} />
              <CampusRouteLayer
                origin={origin}
                destination={campus}
                travelMode={travelMode}
                onRouteResult={setRouteSummary}
                onRouteError={setRouteError}
                onRouteLoading={setRouteLoading}
              />
            </GoogleMap>
          </div>
        )}
      </div>

      {/* Live Directions Bar under map */}
      <div className="p-4 sm:p-5 bg-white border-t border-slate-200 rounded-b-2xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-800">
            Live Directions to {config.tabLabel}
          </p>
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={geoLoading}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0093e0] hover:underline disabled:opacity-60 cursor-pointer"
          >
            <Crosshair className="h-3.5 w-3.5" />
            {geoLoading ? 'Locating...' : 'Use my location'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={originInput}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setOriginInput(e.target.value);
                setShowSuggestions(true);
                if (origin) setOrigin(null);
              }}
              placeholder="Starting point (e.g. Nathullabad)"
              aria-label="Starting point for directions"
              className="w-full h-10 pl-9 pr-8 bg-[#F8F9FC] border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff] focus:bg-white"
            />
            {(originInput || origin) && (
              <button
                type="button"
                onClick={clearOrigin}
                aria-label="Clear starting point"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            {showSuggestions && suggestions.length > 0 && (
              <ul
                role="listbox"
                className="absolute z-20 left-0 right-0 bottom-full mb-1 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden divide-y divide-slate-100 max-h-48 overflow-y-auto"
              >
                {suggestions.map((item, idx) => {
                  const label = item.placePrediction?.text.text;
                  if (!label) return null;
                  return (
                    <li key={item.placePrediction?.placeId ?? `${label}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => handleSelectSuggestion(item)}
                        className="w-full text-left px-3 py-2 text-xs text-slate-800 hover:bg-[#eaf6ff] cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setTravelMode('DRIVING')}
              className={`px-3 h-8 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                travelMode === 'DRIVING' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              Drive
            </button>
            <button
              type="button"
              onClick={() => setTravelMode('WALKING')}
              className={`px-3 h-8 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                travelMode === 'WALKING' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              Walk
            </button>
          </div>

          <a
            href={externalDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Navigation className="h-3.5 w-3.5" />
            Directions
          </a>
        </div>

        {geoError && <p className="text-xs text-red-700">{geoError}</p>}
        {routeError && <p className="text-xs text-red-700">{routeError}</p>}
        {routeLoading && <p className="text-xs text-slate-500">Calculating live route...</p>}
        {routeSummary && !routeLoading && (
          <div className="flex items-center justify-between text-xs bg-[#eaf6ff] border border-sky-200/80 rounded-lg px-3.5 py-2.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-sky-800">
              <RouteIcon className="h-3.5 w-3.5" />
              Route distance &amp; time
            </span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              {(routeSummary.distanceMeters / 1000).toFixed(2)} km · ~
              {Math.max(1, Math.round(routeSummary.durationMillis / 60000))} mins
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function CampusMapSection() {
  const [activeCampus, setActiveCampus] = useState<CampusKey>('barishal');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [bannerError, setBannerError] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAMPUSES[activeCampus].addressLabel);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 1800);
    } catch {
      // Ignore safely
    }
  };

  return (
    <section id="contact" className="bg-[#F8F9FC] py-16 lg:py-20 border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-[#0093e0] mb-2">Get In Touch</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Contact &amp; Live Campus Location
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Have questions about our courses, industrial attachments, or admissions? Reach our team
            directly or locate our campuses on the live map below.
          </p>
        </div>

        {!bannerError && (
          <div className="mb-8 rounded-2xl overflow-hidden border border-slate-200 bg-white max-h-[260px]">
            <img
              src="/assets/banner/contactImg.jpeg"
              alt="South Bangla Polytechnic Institute campus banner"
              onError={() => setBannerError(true)}
              className="w-full h-full max-h-[260px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Information Card matching user's Vercel site */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Get In Touch</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Reach our admission desk via WhatsApp, phone, or email, or switch campuses to
                  navigate directly on Google Maps.
                </p>
              </div>

              <a
                href={INSTITUTE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#04a9ff]/60 hover:bg-[#eaf6ff]/40 transition-colors"
              >
                <div className="h-11 w-11 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-800">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">WhatsApp</p>
                  <p className="font-semibold font-mono text-slate-900 tabular-nums">
                    {INSTITUTE_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={`tel:+880${INSTITUTE_INFO.phone.replace(/\D/g, '').slice(1)}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#04a9ff]/60 hover:bg-[#eaf6ff]/40 transition-colors"
              >
                <div className="h-11 w-11 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-800">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone / Hotline</p>
                  <p className="font-semibold font-mono text-slate-900 tabular-nums">
                    {INSTITUTE_INFO.phone} · {INSTITUTE_INFO.hotlineDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${INSTITUTE_INFO.email}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#04a9ff]/60 hover:bg-[#eaf6ff]/40 transition-colors"
              >
                <div className="h-11 w-11 shrink-0 rounded-full bg-slate-100 flex items-center justify-center text-slate-800">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="font-semibold text-slate-900 truncate">{INSTITUTE_INFO.email}</p>
                </div>
              </a>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 shrink-0 rounded-full bg-[#eaf6ff] flex items-center justify-center text-[#0093e0]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-500">Selected Campus</p>
                    <p className="font-semibold text-slate-900 leading-snug">
                      {CAMPUSES[activeCampus].addressLabel}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{INSTITUTE_INFO.officeHours}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(Object.keys(CAMPUSES) as CampusKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveCampus(key)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          activeCampus === key
                            ? 'bg-white text-slate-950 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {key === 'barishal' ? 'Barishal' : 'Barguna'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0093e0] hover:underline cursor-pointer shrink-0"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Google Map Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                language="en"
                region="BD"
                libraries={['places', 'marker', 'routes']}
              >
                <LiveMapPanel activeCampusKey={activeCampus} />
              </APIProvider>
            ) : (
              <div className="h-full min-h-[420px] p-10 flex flex-col items-center justify-center text-center">
                <MapPin className="h-8 w-8 text-[#0093e0] mb-3" />
                <h3 className="text-lg font-bold text-slate-900">
                  {CAMPUSES[activeCampus].addressLabel}
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-md">
                  Google Maps API key is not configured in this environment. Open this campus
                  directly on Google Maps for directions.
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    CAMPUSES[activeCampus].searchQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#04a9ff] text-white text-sm font-semibold rounded-lg hover:bg-[#0093e0]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
