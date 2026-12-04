export type ApiWinner = {
  id: string;
  firstName?: string | null;
  middleName?: string | null;
  lastName?: string | null;
  profilePictureUrl?: string | null;
  sex?: string | null;
  voteCount?: number | null;
};

export type ApiWinnerEvent = {
  id: string;
  title?: string | null;
  votingEndTime?: string | null;
  winners?: ApiWinner[] | null;
};

export type PublicWinner = {
  id: string;
  name: string;
  photo: string | null;
  sex: string | null;
  votes: number;
};

export type PublicWinnerEvent = {
  id: string;
  title: string;
  end?: string | null;
  winners: PublicWinner[];
};

export type PublicWinnerPage = {
  totalPages: number;
  size: number;
  totalElements: number;
  hasNext: boolean;
  hasPrevious: boolean;
  content: PublicWinnerEvent[];
};

export function toPublicWinner(winner: ApiWinner): PublicWinner {
  return {
    id: winner.id,
    name: [winner.firstName, winner.middleName, winner.lastName].filter(Boolean).join(" "),
    photo: winner.profilePictureUrl ?? null,
    sex: winner.sex ?? null,
    votes: typeof winner.voteCount === "number" ? winner.voteCount : 0,
  };
}

export function toPublicWinnerEvent(event: ApiWinnerEvent): PublicWinnerEvent {
  return {
    id: event.id,
    title: event.title ?? "",
    end: event.votingEndTime,
    winners: (event.winners ?? []).map(toPublicWinner),
  };
}

export function toPublicWinnerPage(page: {
  totalPages?: number;
  size?: number;
  totalElements?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  content?: ApiWinnerEvent[];
}): PublicWinnerPage {
  return {
    totalPages: page.totalPages ?? 0,
    size: page.size ?? 0,
    totalElements: page.totalElements ?? 0,
    hasNext: page.hasNext ?? false,
    hasPrevious: page.hasPrevious ?? false,
    content: (page.content ?? []).map(toPublicWinnerEvent),
  };
}
