"use client";

import { useEffect, useState } from "react";
import { srcSetFor } from "@ros/shared/picture";
import { parseApiDate } from "@ros/shared/dates";
import type { PublicWinner, PublicWinnerEvent, PublicWinnerPage } from "@/lib/face-of-the-month-winners";

const PAGE_SIZE = 6;

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function winnerRole(winner: PublicWinner) {
  if (winner.sex === "MALE") return "Brother";
  if (winner.sex === "FEMALE") return "Sister";
  return "Winner";
}

function WinnerCard({ winner }: { winner: PublicWinner }) {
  return (
    <div className="ros:flex ros:min-w-32 ros:flex-col ros:items-center ros:gap-2 ros:text-center">
      {winner.photo ? (
        <img
          src={winner.photo}
          srcSet={srcSetFor(winner.photo)}
          sizes="(max-width: 640px) 96px, 112px"
          alt={winner.name}
          loading="lazy"
          decoding="async"
          className="ros:size-24 ros:rounded-full ros:object-cover ros:object-top ros:md:size-28"
        />
      ) : (
        <span className="ros:flex ros:size-24 ros:items-center ros:justify-center ros:rounded-full ros:bg-black ros:text-2xl ros:font-bold ros:text-white ros:md:size-28">
          {initials(winner.name)}
        </span>
      )}
      <p className="ros:font-bold">{winner.name}</p>
      <p className="ros:text-xs ros:uppercase ros:tracking-[0.15em] ros:text-[#00000099]">
        {winnerRole(winner)} · {winner.votes} {winner.votes === 1 ? "vote" : "votes"}
      </p>
    </div>
  );
}

export default function FaceOfTheMonthHallOfFame() {
  const [pageNo, setPageNo] = useState(0);
  const [page, setPage] = useState<PublicWinnerPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<PublicWinnerEvent | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetch(`/api/face-of-the-month/winners?pageNo=${pageNo}&pageSize=${PAGE_SIZE}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.error || "Unable to load past winners.");
        }
        return response.json() as Promise<PublicWinnerPage>;
      })
      .then((result) => {
        if (active) setPage(result);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load past winners.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pageNo]);

  async function toggleWinners(event: PublicWinnerEvent) {
    if (selectedId === event.id) {
      setSelectedId(null);
      setSelectedEvent(null);
      setDetailError("");
      return;
    }

    setSelectedId(event.id);
    setSelectedEvent(null);
    setDetailLoading(true);
    setDetailError("");
    try {
      const response = await fetch(`/api/face-of-the-month/${encodeURIComponent(event.id)}/winners`, { cache: "no-store" });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || "Unable to load winners for this month.");
      }
      setSelectedEvent(await response.json() as PublicWinnerEvent);
    } catch (err: unknown) {
      setDetailError(err instanceof Error ? err.message : "Unable to load winners for this month.");
    } finally {
      setDetailLoading(false);
    }
  }

  return (
    <div className="ros:flex ros:flex-col ros:gap-8">
      {loading && (
        <div className="ros:grid ros:grid-cols-1 ros:gap-4 ros:md:grid-cols-2 ros:lg:grid-cols-3" aria-label="Loading past winners">
          {[1, 2, 3].map((item) => (
            <div key={item} className="ros:h-48 ros:animate-pulse ros:rounded-lg ros:bg-[#F4F4F4]" />
          ))}
        </div>
      )}

      {error && <p role="alert" className="ros:text-center ros:text-sm ros:text-red-700">{error}</p>}

      {!loading && !error && page?.content.length === 0 && (
        <p className="ros:rounded-lg ros:border ros:border-[#00000014] ros:bg-[#FAFAFA8F] ros:p-8 ros:text-center ros:text-[#00000099]">
          There are no past winners to display yet.
        </p>
      )}

      {!loading && !error && page && page.content.length > 0 && (
        <div className="ros:grid ros:grid-cols-1 ros:gap-4 ros:md:grid-cols-2 ros:lg:grid-cols-3">
          {page.content.map((event) => {
            const expanded = selectedId === event.id;
            const heading = event.title || parseApiDate(event.end)?.toLocaleDateString("en-GB", { month: "long", year: "numeric" }) || "Face of the Month";

            return (
              <article key={event.id} className="ros:flex ros:flex-col ros:items-center ros:gap-5 ros:rounded-lg ros:border ros:border-[#00000014] ros:bg-[#FAFAFA8F] ros:p-6">
                <h3 className="ros:text-center ros:text-sm ros:font-bold ros:uppercase ros:tracking-[0.15em]">{heading}</h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => void toggleWinners(event)}
                  className="ros:rounded-full ros:border ros:border-[#DF4E4E] ros:px-4 ros:py-2 ros:text-xs ros:font-bold ros:uppercase ros:tracking-[0.12em] ros:text-[#DF4E4E] ros:transition ros:hover:bg-[#DF4E4E] ros:hover:text-white"
                >
                  {expanded ? "Hide winners" : "View winners"}
                </button>
                {detailLoading && expanded && <p role="status" className="ros:text-sm ros:text-[#00000099]">Loading winners…</p>}
                {expanded && detailError && <p role="alert" className="ros:text-center ros:text-sm ros:text-red-700">{detailError}</p>}
                {selectedEvent?.id === event.id && (
                  selectedEvent.winners.length > 0 ? (
                    <div className="ros:flex ros:flex-wrap ros:justify-center ros:gap-6">
                      {selectedEvent.winners.map((winner) => <WinnerCard key={winner.id} winner={winner} />)}
                    </div>
                  ) : <p className="ros:text-sm ros:text-[#00000099]">No winners have been announced for this month.</p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {!loading && !error && page && page.totalPages > 1 && (
        <nav aria-label="Past winners pages" className="ros:flex ros:items-center ros:justify-center ros:gap-5">
          <button
            type="button"
            disabled={!page.hasPrevious}
            onClick={() => {
              setSelectedId(null);
              setSelectedEvent(null);
              setPageNo((current) => Math.max(0, current - 1));
            }}
            className="ros:rounded-full ros:border ros:border-black ros:px-5 ros:py-3 ros:text-[0.75rem] ros:font-extrabold ros:uppercase ros:tracking-[.2em] ros:transition ros:hover:bg-black ros:hover:text-white ros:disabled:cursor-not-allowed ros:disabled:opacity-40"
          >
            Previous
          </button>
          <span className="ros:text-sm ros:text-[#00000099]">Page {pageNo + 1} of {page.totalPages}</span>
          <button
            type="button"
            disabled={!page.hasNext}
            onClick={() => {
              setSelectedId(null);
              setSelectedEvent(null);
              setPageNo((current) => current + 1);
            }}
            className="ros:rounded-full ros:border ros:border-black ros:px-5 ros:py-3 ros:text-[0.75rem] ros:font-extrabold ros:uppercase ros:tracking-[.2em] ros:transition ros:hover:bg-black ros:hover:text-white ros:disabled:cursor-not-allowed ros:disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
