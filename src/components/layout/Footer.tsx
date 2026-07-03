"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SITE_NAME, FOOTER_QUOTE, SOCIAL_LINKS, NAV_ITEMS } from "@/lib/constants";
import { AI_ASSISTANTS } from "@/data/ai";

// ── Animated divider ─────────────────────────────────────────

function GradientDivider() {
  return (
    <div
      aria-hidden="true"
      style={{
        height: 1,
        background:
          "linear-gradient(90deg, transparent, rgba(110,231,255,0.3) 30%, rgba(139,92,246,0.3) 70%, transparent)",
        marginBottom: 64,
      }}
    />
  );
}

// ── Social links ─────────────────────────────────────────────

interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  id: string;
}

function SocialLink({ href, label, icon, id }: SocialLinkProps) {
  return (
    <a
      href={href}
      id={id}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#B0B0B0",
        fontSize: 16,
        transition: "border-color 0.2s, color 0.2s, background 0.2s, transform 0.2s",
        textDecoration: "none",
      }}
      className="hover:border-[#6EE7FF]/50 hover:text-[#6EE7FF] hover:bg-[#6EE7FF]/5 hover:-translate-y-0.5"
    >
      {icon}
    </a>
  );
}

// ── Column heading ────────────────────────────────────────────

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        fontFamily: "Space Grotesk, sans-serif",
        fontWeight: 600,
        fontSize: 12,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#606060",
        marginBottom: 20,
      }}
    >
      {children}
    </h3>
  );
}

// ── Footer link ───────────────────────────────────────────────

function FooterLink({
  href,
  children,
  id,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  id: string;
  external?: boolean;
}) {
  const props = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link
      href={href}
      id={id}
      {...props}
      style={{
        display: "block",
        fontFamily: "Inter, sans-serif",
        fontSize: 14,
        color: "#606060",
        transition: "color 0.2s",
        marginBottom: 12,
        textDecoration: "none",
      }}
      className="hover:text-[#B0B0B0]"
    >
      {children}
    </Link>
  );
}

// ── Main Footer ───────────────────────────────────────────────

export default function Footer() {
  const featuredAIs = AI_ASSISTANTS.filter((ai) => ai.featured).slice(0, 5);
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="about"
      role="contentinfo"
      aria-label="Site footer"
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        paddingTop: 80,
        paddingBottom: 40,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "40px 60px",
            marginBottom: 64,
          }}
          className="max-md:grid-cols-2 max-sm:grid-cols-1"
        >
          {/* Brand column */}
          <div>
            {/* Logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #6EE7FF, #8B5CF6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 16px rgba(110,231,255,0.3)",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "#050505",
                  }}
                />
              </span>
              <span
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  background: "linear-gradient(135deg, #fff 60%, #6EE7FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {SITE_NAME}
              </span>
            </div>

            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: "#606060",
                lineHeight: 1.7,
                maxWidth: 280,
                marginBottom: 24,
              }}
            >
              One portal to access the world&apos;s most powerful AI assistants.
              Discover, compare, and launch for free.
            </p>

            {/* Social icons */}
            <div
              style={{ display: "flex", gap: 10 }}
              aria-label="Social media links"
            >
              <SocialLink
                href={SOCIAL_LINKS.github}
                label="Visit our GitHub"
                id="footer-github"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                }
              />
              <SocialLink
                href={SOCIAL_LINKS.linkedin}
                label="Visit our LinkedIn"
                id="footer-linkedin"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                }
              />
              <SocialLink
                href={SOCIAL_LINKS.portfolio}
                label="Visit our portfolio"
                id="footer-portfolio"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                }
              />
              <SocialLink
                href={SOCIAL_LINKS.contact}
                label="Contact us"
                id="footer-contact"
                icon={
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                }
              />
            </div>
          </div>

          {/* Navigate column */}
          <div>
            <ColHeading>Navigate</ColHeading>
            {NAV_ITEMS.map((item) => (
              <FooterLink key={item.href} href={item.href} id={`footer-nav-${item.label.toLowerCase()}`}>
                {item.label}
              </FooterLink>
            ))}
          </div>

          {/* AI Tools column */}
          <div>
            <ColHeading>AI Tools</ColHeading>
            {featuredAIs.map((ai) => (
              <FooterLink
                key={ai.id}
                href={ai.website}
                id={`footer-ai-${ai.id}`}
                external
              >
                {ai.name}
              </FooterLink>
            ))}
            <FooterLink href="#explore" id="footer-view-all">
              View all →
            </FooterLink>
          </div>

          {/* Legal / info column */}
          <div>
            <ColHeading>Info</ColHeading>
            <FooterLink href="#compare" id="footer-compare">Compare AI</FooterLink>
            <FooterLink href="#timeline" id="footer-timeline">Timeline</FooterLink>
            <FooterLink href="#explore" id="footer-explore">Explore</FooterLink>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
                color: "#404040",
                lineHeight: 1.6,
                marginTop: 16,
              }}
            >
              No affiliation with any AI company.
              All links are official.
            </p>
          </div>
        </div>

        <GradientDivider />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          {/* Quote */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontStyle: "italic",
              fontSize: 14,
              color: "#404040",
              letterSpacing: "0.01em",
            }}
          >
            &ldquo;{FOOTER_QUOTE}&rdquo;
          </motion.p>

          {/* Copyright */}
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              color: "#404040",
            }}
          >
            © {currentYear} {SITE_NAME}. Built with ♥ for the AI community.
          </p>
        </div>
      </div>
    </footer>
  );
}
