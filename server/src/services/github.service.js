const GITHUB_API_URL = process.env.GITHUB_API_URL;
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const fetchGitHubProfile = async () => {
  if (!GITHUB_API_URL || !GITHUB_USERNAME) {
    throw new Error("GitHub configuration is missing");
  }

  const response = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(GITHUB_TOKEN && {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      }),
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status}`);
  }

  const profile = await response.json();

  return {
    username: profile.login,
    name: profile.name,
    avatarUrl: profile.avatar_url,
    bio: profile.bio,
    publicRepos: profile.public_repos,
    followers: profile.followers,
    following: profile.following,
    profileUrl: profile.html_url,
  };
};

const fetchGitHubActivity = async () => {
  if (!GITHUB_USERNAME || !GITHUB_TOKEN) {
    throw new Error("GitHub username or token is missing");
  }

  const today = new Date();
  const from = new Date(today);
  from.setFullYear(today.getFullYear() - 1);

  const query = `
    query ($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: {
        username: GITHUB_USERNAME,
        from: from.toISOString(),
        to: today.toISOString(),
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`GitHub GraphQL request failed: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  const calendar =
    result.data?.user?.contributionsCollection?.contributionCalendar;

  if (!calendar) {
    throw new Error("GitHub contribution calendar was not returned");
  }

  const dailyActivity = {};

  calendar.weeks.forEach((week) => {
    week.contributionDays.forEach((day) => {
      dailyActivity[day.date] = day.contributionCount;
    });
  });

  return {
    totalContributions: calendar.totalContributions,
    totalPushEvents: calendar.totalContributions,
    dailyActivity,
  };
};

module.exports = {
  fetchGitHubProfile,
  fetchGitHubActivity,
};
