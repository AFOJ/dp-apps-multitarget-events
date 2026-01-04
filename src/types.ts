export type DeskproUser = {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  titlePrefix: string;
  isDisabled: boolean;
  isAgent: boolean;
  isConfirmed: boolean;
  emails: string[];
  primaryEmail: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  customFields: Record<string, any>;
  language: string;
  locale: string;
};

export interface DeskproOrganisation {
  id: string;
  name: string;
  summary: string;
  dateCreated: string;
  customFields: Record<string, unknown>;
}

/**
 * Contact User data specific to tickets
 */
type TicketUserContact = {
  id: string;
  comment: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
} | {
  id: string;
  comment: string;
  number: string;
  type: string;
  code: string;
} | {
  id: string;
  comment: string;
  url: string;
} | {
  id: string;
  comment: string;
  type: string;
  username: string;
  profileUrl: string;
} | {
  id: string;
  comment: string;
  type: string;
  username: string;
} | undefined;

export interface DeskproTicket {
  id: string;
  permalinkUrl: string;
  subject: string;
  status: string;
  creationSystem: string;
  emailAccountAddress: string;
  receivedEmailAccountAddress: string;
  primaryUser: TicketUser & {
    customFields: Record<string, unknown>;
  };
  followers: TicketUser[];
  organization: {
    id: string;
    name: string;
    customFields: Record<string, unknown>;
  };
  attachments: {
    id: string;
    filename: string;
    filesize: string;
    contentType: string;
    downloadUrl: string;
  }[];
  customFields: Record<string, unknown>;
  billingCharges: {
    id: string;
    amount: string;
    chargeTime: string;
    dateCreated: string;
    fields: Record<string, unknown>;
  }[];
  team?: {
    id: string;
    name: string;
  } | undefined;
  ref: string;
  labels: {
    id: string;
    name: string;
  }[];
  department?:
  | {
    id: string | undefined;
    name: string;
  }
  | undefined;
  urgency: string;
  agent: TicketUser;
  ccs: TicketUser[];
  createdAt: string | undefined;
  resolvedAt: string | undefined;
  archivedAt: string | undefined;
  lastAgentReplyAt: string | undefined;
  lastUserReplyAt: string | undefined;
  statusChangedAt: string | undefined;
}

/**
 * User data specific to tickets
 */
type TicketUser = {
  id: string;
  email: string;
  emails: string[];
  firstName: string;
  lastName: string;
  displayName: string;
  language: string;
  locale: string;
  phoneNumbers: {
    id: string;
    ext: string;
    label: string;
    number: string;
    guessedType: string;
  }[];
  primaryOrgMember: {
    position: string;
    isManager: string;
    organization: {
      id: string;
      name: string;
    };
  } | undefined;
  orgMembers: {
    position: string;
    isManager: string;
    organization: {
      id: string;
      name: string;
    };
  }[];
  contacts: TicketUserContact[];
}

export type ContextData = {
  user?: DeskproUser;
  organisation?: DeskproOrganisation
  ticket?: DeskproTicket;
};
