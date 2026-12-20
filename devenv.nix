{ pkgs, lib, config, inputs, ... }:

{
  # 1. Environment Variables (Local defaults; override secrets in .env.local)
  env = {
    NODE_ENV = "development";
    PUBLIC_APP_URL = "http://localhost:4321";
    # Local Supabase default keys (printed when running `supabase start`)
    PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    # Payment Gateway Sandbox Endpoints
    ESEWA_EPAY_URL = "https://esewa.com.np";
    KHALTI_API_URL = "https://khalti.com";
    # Ensure Playwright uses Nix-managed browsers instead of downloading incompatible binaries
    PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1";
    PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
  };

  # 2. System & CLI Tools
  packages = with pkgs; [

    #dev tools
    git
    jq
    curl
    antigravity-cli
    openssl
    supabase-cli       # Local Postgres, Auth, Storage, and Edge Functions
    wrangler           # Cloudflare Pages & Workers local emulation/deploy
    gh                 # GitHub CLI
    playwright-driver.browsers # Headless Chromium/Firefox for Playwright MCP
  ];

  # 3. JavaScript / TypeScript Runtime
  languages = {
    javascript = {
      enable = true;
      package = pkgs.nodejs_22;
      pnpm.enable = true;
    };
    typescript.enable = true;
  };

  # 4. Concurrent Dev Processes (`devenv up`)
  processes = {
    # Astro dev server with Cloudflare Pages adapter bindings
    astro.exec = "pnpm dev --port 4321";
    
  };

  # 5. Custom Project Scripts
  scripts = {
    # Start local Supabase stack (requires Docker/OrbStack running)
    db-start.exec = "supabase start";
    db-stop.exec = "supabase stop";
    db-reset.exec = "supabase db reset";
    
    # Generate TypeScript types from your local Supabase schema
    db-types.exec = "supabase gen types typescript --local > src/types/supabase.ts";

    # Build and preview locally using Cloudflare Pages runtime (workerd)
    cf-preview.exec = "pnpm build && wrangler pages dev ./dist";
    cf-deploy.exec = "pnpm build && wrangler pages deploy ./dist";

    # Quick helper to verify all MCP server binaries are reachable
    mcp-check.exec = ''
      echo "Checking MCP dependencies..."
    '';
  };

  # 6. Automated Pre-Commit Git Hooks
  git-hooks.hooks = {
    prettier = {
      enable = true;
      types_or = [ "javascript" "jsx" "ts" "tsx" "css" "json" "markdown" ];
    };
    eslint.enable = true;
  };

  # 7. Shell Entry Hook
  enterShell = ''
    # Load secrets from .env.local if present
    if [ -f .env.local ]; then
      set -a
      source .env.local
      set +a
    fi

    echo "🚀 Astro + Supabase + Cloudflare environment loaded!"
    echo "👉 Run 'db-start' to boot Supabase, then 'devenv up' for Astro + Stripe webhooks."
  '';
}

