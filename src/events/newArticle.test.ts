import { ButtonStyle } from "discord.js";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { deliverContentToAll } from "../utils/messaging";
import newArticle from "./newArticle";

vi.mock("../utils/messaging", () => ({
  deliverContentToAll: vi.fn(),
}));

describe("newArticle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("delivers an article", () => {
    const article = {
      title: "A new story",
      link: "https://hltv.org/news/1",
      pubDate: new Date(),
      content: "Story content",
      contentSnippet: "Story content",
      guid: "article-1",
      isoDate: "2024-01-01T00:00:00.000Z",
      media: { $: { url: "https://hltv.org/image.jpg" } },
    };

    newArticle({} as never, article);

    expect(deliverContentToAll).toHaveBeenCalledWith(
      {},
      "A new story",
      {
        content: "A new story https://hltv.org/news/1",
        embeds: [
          {
            title: "A new story",
            description: "Story content",
            url: "https://hltv.org/news/1",
            color: 0x3c6ea1,
            author: {
              name: "HLTV",
              icon_url:
                "https://www.hltv.org/img/static/favicon/apple-touch-icon.png",
              url: "https://www.hltv.org",
            },
            image: { url: "https://hltv.org/image.jpg" },
            footer: {
              text: "HLTV.org",
              icon_url:
                "https://www.hltv.org/img/static/favicon/apple-touch-icon.png",
            },
            timestamp: "2024-01-01T00:00:00.000Z",
          },
        ],
        components: [
          {
            type: 1,
            components: [
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "Read",
                url: "https://hltv.org/news/1",
              },
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "View comments",
                url: "https://hltv.org/news/1#comments",
              },
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "Add to your server",
                url: `https://discord.com/oauth2/authorize?client_id=${process.env.DISCORD_CLIENT_ID}`,
              },
            ],
          },
        ],
      },
      "article-1",
    );
  });

  it("delivers an article without media", () => {
    const article = {
      title: "A story without media",
      link: "https://hltv.org/news/2",
      pubDate: new Date(),
      content: "Story content",
      contentSnippet: "Story content",
      guid: "article-2",
      isoDate: "2024-01-01T00:00:00.000Z",
    };

    newArticle({} as never, article);

    expect(deliverContentToAll).toHaveBeenCalledWith(
      {},
      "A story without media",
      {
        content: "A story without media https://hltv.org/news/2",
        embeds: [
          {
            title: "A story without media",
            description: "Story content",
            url: "https://hltv.org/news/2",
            color: 0x3c6ea1,
            author: {
              name: "HLTV",
              icon_url:
                "https://www.hltv.org/img/static/favicon/apple-touch-icon.png",
              url: "https://www.hltv.org",
            },
            footer: {
              text: "HLTV.org",
              icon_url:
                "https://www.hltv.org/img/static/favicon/apple-touch-icon.png",
            },
            timestamp: "2024-01-01T00:00:00.000Z",
          },
        ],
        components: [
          {
            type: 1,
            components: [
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "Read",
                url: "https://hltv.org/news/2",
              },
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "View comments",
                url: "https://hltv.org/news/2#comments",
              },
              {
                type: 2,
                style: ButtonStyle.Link,
                label: "Add to your server",
                url: `https://discord.com/oauth2/authorize?client_id=${process.env.DISCORD_CLIENT_ID}`,
              },
            ],
          },
        ],
      },
      "article-2",
    );
  });
});
