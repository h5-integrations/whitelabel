enum WidgetStatus {
  LOADING = 'LOADING',
  PAYMENT_COMPLETE = 'PAYMENT_COMPLETE',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  SUBMITTING = 'SUBMITTING',
  SEARCH_CREATED = 'SEARCH_CREATED',
  SEARCH_FAILED = 'SEARCH_FAILED',
  CURRENT_PAGE = 'CURRENT_PAGE',
  LOADED = 'LOADED',
  BOOKING_RESERVED = 'BOOKING_RESERVED',
  BOOKING_AMMENDED = 'BOOKING_AMMENDED',
  BOOKING_CONFIRMED = 'BOOKING_CONFIRMED',
  BOOKING_CANCELLED = 'BOOKING_CANCELLED',
  FAILED = 'FAILED',
  OPEN_PAYMENT_WIDGET = 'OPEN_PAYMENT_WIDGET',
  CLOSE_PAYMENT_WIDGET = 'CLOSE_PAYMENT_WIDGET',
  AUTH_IN_PROGRESS = 'AUTH_IN_PROGRESS',
  AUTH_FAILED = 'AUTH_FAILED',
  AUTH_COMPLETE = 'AUTH_COMPLETE',
  USER_CREATION_IN_PROGRESS = 'USER_CREATION_IN_PROGRESS',
  USER_CREATION_COMPLETE = 'USER_CREATION_COMPLETE',
  USER_CREATION_FAILED = 'USER_CREATION_FAILED',
  FORGOT_PASSWORD_IN_PROGRESS = 'FORGOT_PASSWORD_IN_PROGRESS',
  FORGOT_PASSWORD_FAILED = 'FORGOT_PASSWORD_FAILED',
  FORGOT_PASSWORD_COMPLETE = 'FORGOT_PASSWORD_COMPLETE',
}

enum WidgetType {
  PAYMENTS = 'PAYMENTS',
  SEARCH = 'SEARCH',
  MMB = 'MMB',
  BOOK = 'BOOK',
  AUTH = 'AUTH',
}

interface IframeProps {
  target_dom_id: string;
  src: string;
  name?: string;
  sandbox?: boolean;
  seamless?: boolean;
  allowfullscreen?: boolean;
  allowpaymentrequest?: boolean;
  width?: string | number;
  height?: string | number;
  loading?: 'eager' | 'lazy' | 'auto';
  referrerpolicy?: boolean;
  title?: string;
}

interface IHtmlProps {
  target_dom_id: string;
  q: string;
  preview?: string;
  locale: string;
  width?: string | number;
  height?: string | number;
}

type WidgetEventProps =
  | IPaymentWidgetEventProps
  | ISearchWidgetEventProps
  | IBookWidgetEventProps
  | IManageBookWidgetEventProps;

type WidgetInputProps =
  | IPaymentWidgetInputProps
  | ISearchWidgetInputProps
  | IBookWidgetInputProps
  | IManageBookWidgetInputProps
  | IAuthWidgetInputProps;

interface IPaymentWidgetEventProps {
  status: WidgetStatus;
  message?: string;
  code: number;
  error?: unknown;
  data?: {
    transaction_id: string;
    currency: string;
  };
}

interface IPaymentWidgetInputProps {
  resource_token: string;
  target_dom_id: string;
  hash?: string;
  preview?: string;
  data: {
    token: string;
    locale: 'en' | 'se' | 'no' | 'dk' | 'de' | 'fr' | 'it' | 'es';
    currency: string;
  };
  events: (props: IPaymentWidgetEventProps) => void;
}

interface ISearchWidgetEventProps {
  status: WidgetStatus;
  message?: string;
  code: number;
  error?: unknown;
  data?: {
    data: {
      origin: {
        latitude: number;
        longitude: number;
        name: string;
        city: string;
        country: string;
        boundary: string;
        type: string;
      };
      stops: [
        {
          latitude: number;
          longitude: number;
          name: string;
          city: string;
          country: string;
          boundary: string;
          type: string;
        }
      ];
      pickup_date: {
        date: string;
        datetime: string;
        pickup_timezone: string;
        time: string;
        time_type: string;
      };
      return_date?: {
        date: string;
        datetime: string;
        pickup_timezone: string;
        time: string;
        time_type: string;
      };
      is_return: number;
      is_ondemand: number;
      adults: number;
      children: number;
      infants: number;
    };
    metadata: {
      counter: number;
      environment: 'sandbox' | 'production';
      session_id: string;
      version: number;
    };
  };
}

interface ISearchInput {
  origin: {
    latitude: number;
    longitude: number;
    name: string;
    city: string;
    country: string;
    boundary: string;
    poi_code: string;
    type: string;
  };
  stops: {
    latitude: number;
    longitude: number;
    name: string;
    city: string;
    country: string;
    boundary: string;
    poi_code: string;
    type: string;
  }[];
  adults: number;
  children: number;
  infants: number;
  is_return: number;
  channel_flag: number;
  calc_j1_pickup_time: number;
  calc_j2_pickup_time: number;
  pickup_date: {
    datetime: Date;
    pickup_timezone: string;
    date: string;
    time: string;
    time_type: string;
  };
  return_date: {
    datetime: Date;
    pickup_timezone: string;
    date: string;
    time: string;
    time_type: string;
  };
  is_ondemand: number;
  platform: string;
  language: string;
  response_type: number;
}

interface ISearchWidgetInputProps {
  resource_token: string;
  target_dom_id: string;
  hash: string;
  preview?: string;

  data: {
    products?: ('ride' | 'buses' | 'trains')[];
    default?: ISearchInput;
    currency: string;
    locale:
      | 'en'
      | 'se'
      | 'sv'
      | 'no'
      | 'dk'
      | 'da'
      | 'de'
      | 'fr'
      | 'it'
      | 'es'
      | 'nl';
  };
  events: (props: ISearchWidgetEventProps) => void;
}

interface IBookWidgetEventProps {
  status: WidgetStatus;
  message?: string;
  code: number;
  error?: unknown;
  data?: {
    booking_ref: string;
    agent_ref: string;
    currency: string;
    email: string;
    firstname: string;
    lastname: string;
    adults: number;
    children: number;
    infants: number;
    pickup_datetime: Date;
    pickup_timezone: string;
    return_datetime: Date;
    return_timezone: string;
    origin: {
      latitude: number;
      longitude: number;
      name: string;
      city: string;
      country: string;
    };
    stops: [
      {
        latitude: number;
        longitude: number;
        name: string;
        city: string;
        country: string;
      }
    ];
  };
}

interface IBookWidgetInputProps {
  resource_token: string;
  target_dom_id: string;
  hash: string;
  preview?: string;
  data: {
    search_result_id: string;
    agent_ref?: string;
    currency: string;
    locale:
      | 'en'
      | 'se'
      | 'sv'
      | 'no'
      | 'dk'
      | 'da'
      | 'de'
      | 'fr'
      | 'it'
      | 'es'
      | 'nl';
  };
  events: (props: IBookWidgetEventProps) => void;
}

interface IManageBookWidgetEventProps {
  status: WidgetStatus;
  message?: string;
  code: number;
  error?: unknown;
  data?: {
    booking_ref: string;
    agent_ref: string;
    currency: string;
    email: string;
    firstname: string;
    lastname: string;
    adults: number;
    children: number;
    infants: number;
    pickup_datetime: Date;
    pickup_timezone: string;
    return_datetime: Date;
    return_timezone: string;
    origin: {
      latitude: number;
      longitude: number;
      name: string;
      city: string;
      country: string;
    };
    stops: [
      {
        latitude: number;
        longitude: number;
        name: string;
        city: string;
        country: string;
      }
    ];
  };
}

interface IAuthWidgetInputProps {
  resource_token: string;
  target_dom_id: string;
  hash?: string;
  preview?: string;
  data: {
    currency: string;
    locale: 'en' | 'se' | 'no' | 'dk' | 'de' | 'fr' | 'it' | 'es';
  };
  events: (props: IAuthEventProps) => void;
}

interface IAuthEventProps {
  status: WidgetStatus;
  message?: string;
  code: number;
  error?: unknown;
  data?: {
    access_token: string;
    expires_in: number;
    clientId: string;
    userObject: {
      _id: number;
      id: number;
      type: string;
      title: string;
      status: string;
      firstname: string;
      phonenumber: string;
      lastname: string;
      email: string;
      city: null;
      address: null;
      dob: null;
      tgrsId: string;
      phoneVerified: boolean;
      emailVerified: boolean;
      sendMarketingEmail: boolean;
      sendMarketingSms: boolean;
    };
    account: number;
    variant: number;
    access_expires_at: Date;
  };
}

interface IManageBookWidgetInputProps {
  resource_token: string;
  target_dom_id: string;
  hash: string;
  preview?: string;

  container?: {
    allowfullscreen?: boolean;
    width?: string | number;
    height?: string | number;
  };
  data: {
    lastname: string;
    email: string;
    booking_ref: string;
    currency: string;
    locale:
      | 'en'
      | 'se'
      | 'sv'
      | 'no'
      | 'dk'
      | 'da'
      | 'de'
      | 'fr'
      | 'it'
      | 'es'
      | 'nl';
  };
  events: (props: IManageBookWidgetEventProps) => void;
}