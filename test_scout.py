"""Tests for Bounty Scout's triage logic.

These tests exercise the blocking behaviour of `is_clean_candidate`, including
the "Bounty Alert" meta-issue filter added for issue #237.
"""
import sys
import os

# Make scout_bounties importable when run from the repo root.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import scout_bounties


def make_item(title="", body="", *, pr=False, assignees=None, comments=0):
    """Build a minimal GitHub issue item dict."""
    item = {
        "title": title,
        "body": body or "",
        "comments": comments,
    }
    if pr:
        item["pull_request"] = {}
    if assignees is not None:
        item["assignees"] = assignees
    else:
        item["assignees"] = []
    return item


def test_bounty_alert_meta_issue_is_blocked():
    """Issue #237: the scout's own 'Bounty Alert' meta-issues must be filtered out."""
    item = make_item(title="🎯 Bounty Alert: 16 New Opportunities found", body="Some bounty list")
    assert scout_bounties.is_clean_candidate(item) is False


def test_bounty_alert_case_insensitive():
    item = make_item(title="bounty alert: 5 new opportunities found", body="")
    assert scout_bounties.is_clean_candidate(item) is False


def test_legitimate_bounty_is_kept():
    item = make_item(title="[bounty] fix login crash", body="Reward $100 for a fix")
    assert scout_bounties.is_clean_candidate(item) is True


def test_pull_request_is_blocked():
    item = make_item(title="[bounty] fix login crash", body="Reward $100", pr=True)
    assert scout_bounties.is_clean_candidate(item) is False


def test_assigned_issue_is_blocked():
    item = make_item(title="[bounty] fix login crash", body="Reward $100", assignees=[{"login": "alice"}])
    assert scout_bounties.is_clean_candidate(item) is False


def test_overcrowded_thread_is_blocked():
    item = make_item(title="[bounty] fix login crash", body="Reward $100", comments=100)
    assert scout_bounties.is_clean_candidate(item) is False


def test_blocklist_terms_are_blocked():
    for term in scout_bounties.BLOCKLIST_TERMS:
        item = make_item(title=f"hello {term} world", body="")
        assert scout_bounties.is_clean_candidate(item) is False, f"term {term!r} not blocked"


def test_blocklist_terms_present():
    """Regression guard: 'bounty alert' must be in BLOCKLIST_TERMS (added for #237)."""
    assert "bounty alert" in scout_bounties.BLOCKLIST_TERMS
