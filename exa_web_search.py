"""Web search tool for the blog project, backed by the Exa API (exa-py)."""

import argparse
import os

from dotenv import load_dotenv
from exa_py import Exa

load_dotenv()


def get_client() -> Exa:
    api_key = os.environ.get("EXA_API_KEY")
    if not api_key:
        raise RuntimeError(
            "EXA_API_KEY is not set. Add it to your environment or to a local "
            ".env file (see .env.example)."
        )
    return Exa(api_key=api_key)


def search_web(query: str, num_results: int | None = None):
    """Run a semantic web search and return results with highlight excerpts."""
    exa = get_client()
    kwargs = {"type": "auto", "contents": {"highlights": True}}
    if num_results is not None:
        kwargs["num_results"] = num_results
    return exa.search(query, **kwargs)


def main() -> None:
    parser = argparse.ArgumentParser(description="Search the web with Exa.")
    parser.add_argument("query", help="Natural-language search query")
    parser.add_argument(
        "-n", "--num-results", type=int, default=None, help="Number of results"
    )
    args = parser.parse_args()

    result = search_web(args.query, num_results=args.num_results)
    for item in result.results:
        print(f"- {item.title}\n  {item.url}")
        if getattr(item, "highlights", None):
            print(f"  {item.highlights[0]}")


if __name__ == "__main__":
    main()
