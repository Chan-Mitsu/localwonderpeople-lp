import { useState, useCallback } from 'react';
import { ArrowDown, ArrowUp, ExternalLink, Headphones, Instagram, Facebook } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { AudioArchiveCard } from './components/AudioArchiveCard';
import { SoundwaveHorizon, SubtleWaveformRule } from './components/AcousticBackdrop';
import { MomentArtwork } from './components/MomentArtwork';
import {
  ARCHIVE_EPISODES,
  CAST_MEMBERS,
  EVENT_HIGHLIGHTS,
  MEDIA_ASSETS,
  PROGRAM_PRINCIPLES,
  SOCIAL_LINKS,
} from './data/content';

export default function App() {
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null);

  const handleNavigate = useCallback((targetId: string) => {
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#070B14] text-[#F4F0E8]">
      {/* Skip link for keyboard and screen-reader users */}
      <a
        href="#archive"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#C9A45C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#070B14]"
      >
        音声アーカイブへスキップ
      </a>

      <Header onNavigate={handleNavigate} />

      <main>
        {/* ---------------------------------------------------------------- */}
        {/* 1. HERO SECTION (ファーストビュー)                                 */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative overflow-hidden border-b border-[#222F4A]/60 pb-14 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
          {/* Subtle ambient radial glow & acoustic horizon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(201,164,92,0.14),transparent_62%)]"
          />
          <SoundwaveHorizon className="absolute inset-x-0 bottom-8 h-36 w-full opacity-45" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Upper English Editorial Kicker */}
            <div className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center sm:mb-7">
              <span className="font-display-en text-xs font-medium tracking-[0.26em] text-[#E2C07A] sm:text-sm">
                RADIO DOCUMENTARY
              </span>
              <span className="hidden h-px w-8 bg-[#C9A45C]/50 sm:inline-block" aria-hidden="true" />
              <span className="font-display-en text-xs font-medium tracking-[0.26em] text-[#C6CDD8] sm:text-sm">
                SPECIAL GUEST ARCHIVE
              </span>
            </div>

            {/* Key Visual Frame — intact 16:9 ratio, zero cropping, zero text overlays */}
            <figure className="mx-auto max-w-5xl overflow-hidden rounded-sm border border-[#C9A45C]/35 bg-[#0B1220] shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
              <ResilientImage
                src={MEDIA_ASSETS.keyVisual.src}
                alt={MEDIA_ASSETS.keyVisual.alt}
                width={MEDIA_ASSETS.keyVisual.width}
                height={MEDIA_ASSETS.keyVisual.height}
                loading="eager"
                fetchPriority="high"
                className="block h-auto w-full object-contain"
                fallbackTitle="キービジュアル"
              />
            </figure>

            {/* Primary Editorial Copy & Event Metadata below the key visual */}
            <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <h1 className="font-display-jp text-[clamp(1.9rem,4.2vw,3.15rem)] font-bold leading-[1.28] tracking-[0.02em] text-[#F4F0E8]">
                  あの日の熱気が、
                  <br className="hidden sm:inline" />
                  声でよみがえる。
                </h1>
                <p className="mt-4 max-w-xl text-base leading-[1.85] text-[#C6CDD8] sm:text-[17px]">
                  日台交流フェスタの舞台裏と、人と人とのつながりを語る特別アーカイブ。
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleNavigate('archive')}
                    className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-sm bg-[#C9A45C] px-7 py-3.5 text-sm font-bold tracking-[0.08em] text-[#070B14] transition-colors duration-200 hover:bg-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A] sm:px-8 sm:text-base"
                  >
                    <Headphones className="h-5 w-5" aria-hidden="true" />
                    <span>音声アーカイブを聴く</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('story')}
                    className="inline-flex min-h-[48px] items-center gap-2 border-b border-[#C6CDD8]/40 px-1 py-2 text-sm font-medium text-[#C6CDD8] transition-colors hover:border-[#E2C07A] hover:text-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
                  >
                    <span>振り返りを読む</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Clean unboxed editorial metadata ledger */}
              <dl className="divide-y divide-[#222F4A]/80 border-t border-b border-[#222F4A]/80 text-sm lg:col-span-5">
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="font-display-en shrink-0 text-xs tracking-[0.18em] text-[#E2C07A]">
                    PROGRAM
                  </dt>
                  <dd className="text-[#F4F0E8] sm:text-right">
                    ゆめのたね放送局 『ローカル・ワンダー・ピープル』
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="font-display-en shrink-0 text-xs tracking-[0.18em] text-[#E2C07A]">
                    SPECIAL GUEST
                  </dt>
                  <dd className="font-display-jp text-base font-semibold tracking-wider text-[#F4F0E8] sm:text-right">
                    北澤 光弘
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <dt className="font-display-en shrink-0 text-xs tracking-[0.18em] text-[#E2C07A]">
                    EVENT
                  </dt>
                  <dd className="tabular-nums text-[#F4F0E8] sm:text-right">
                    <span>2026.10.11 SUN</span>
                    <span className="mx-2 text-[#5C6B84]" aria-hidden="true">
                      ·
                    </span>
                    <span>日台交流フェスタ</span>
                    <br className="hidden sm:inline" />
                    <span className="ml-2 text-[#C6CDD8] sm:ml-0">鶴見公会堂</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 2. EVENT STORY SECTION (イベント振り返り)                          */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="story"
          className="scroll-mt-16 border-b border-[#222F4A]/60 bg-[#0B1220] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="font-display-en text-xs tracking-[0.24em] text-[#E2C07A] sm:text-sm">
                  EVENT STORY
                </p>
                <h2 className="font-display-jp mt-3 text-[clamp(1.55rem,3vw,2.35rem)] font-bold leading-[1.38] text-[#F4F0E8]">
                  2026年10月11日。
                  <br />
                  あの日、鶴見公会堂に生まれた熱気。
                </h2>

                <div className="mt-7 h-px w-16 bg-gradient-to-r from-[#C9A45C] to-[#9E1F28]" aria-hidden="true" />

                <div className="mt-8 space-y-6 text-[15px] leading-[1.95] text-[#D7DCE5] sm:text-base">
                  <p>
                    2026年10月11日（日）、鶴見公会堂で開催された「日台交流フェスタ」。
                  </p>
                  <p>
                    当日の会場を盛り上げたのは、よみがえり公式アンバサダー・高橋諒選手率いる「チーム高橋諒」による大迫力のエキシビジョンマッチ。
                  </p>
                  <p>
                    会場を包み込んだ歓声、ステージパフォーマンス、そして国や地域を越えた人と人との交流。
                  </p>
                  <p>
                    今回のラジオ番組では、当日のステージパフォーマンスの司会MCも務めた土佐嘉胤氏、蒲谷真美氏と、ゲストの北澤光弘が、イベントの舞台裏や心に残った瞬間を振り返ります。
                  </p>
                </div>
              </div>

              {/* Authentic studio recording photo in natural vertical proportion */}
              <div className="lg:col-span-5">
                <figure className="mx-auto max-w-[360px] lg:ml-auto lg:mr-0">
                  <div className="overflow-hidden rounded-sm border border-[#263452] bg-[#070B14] shadow-[0_20px_56px_rgba(0,0,0,0.45)]">
                    <ResilientImage
                      src={MEDIA_ASSETS.studioRecording.src}
                      alt={MEDIA_ASSETS.studioRecording.alt}
                      width={MEDIA_ASSETS.studioRecording.width}
                      height={MEDIA_ASSETS.studioRecording.height}
                      loading="lazy"
                      className="block h-auto w-full object-contain"
                      fallbackTitle="スタジオ収録風景"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-xs tracking-wide text-[#9BA5B4] lg:text-right">
                    ゆめのたね放送局 スタジオ収録風景
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 3. AUDIO ARCHIVE SECTION (音声アーカイブ・最重要)                   */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="archive"
          className="relative scroll-mt-16 overflow-hidden border-b border-[#222F4A]/60 bg-[#070B14] py-20 sm:py-28 lg:py-32"
        >
          {/* Ambient spotlight centered behind the audio archive */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,164,92,0.11),transparent_60%)]"
          />
          <SoundwaveHorizon className="absolute inset-x-0 top-12 h-32 w-full opacity-35" />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <SubtleWaveformRule />
              </div>
              <p className="font-display-en text-xs font-medium tracking-[0.28em] text-[#E2C07A] sm:text-sm">
                LISTEN TO THE ARCHIVE
              </p>
              <h2 className="font-display-jp mt-3 text-[clamp(1.7rem,3.6vw,2.65rem)] font-bold leading-[1.32] text-[#F4F0E8]">
                あの日の物語を、ラジオでもう一度。
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.9] text-[#C6CDD8] sm:text-base">
                日台交流フェスタの熱気、出演者たちの想い、そして人と人とのつながり。
                <br className="hidden sm:inline" />
                ここでしか聴けない振り返りトークを、ぜひお楽しみください。
              </p>
            </div>

            <div className="mt-12 space-y-6 sm:mt-14 sm:space-y-8">
              {ARCHIVE_EPISODES.map((episode) => (
                <AudioArchiveCard
                  key={episode.id}
                  episode={episode}
                  isActive={activePlayerId === episode.id}
                  onActivate={setActivePlayerId}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 4. EVENT HIGHLIGHTS SECTION (イベントの見どころ)                    */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="highlights"
          className="scroll-mt-16 border-b border-[#222F4A]/60 bg-[#0B1220] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-display-en text-xs tracking-[0.24em] text-[#E2C07A] sm:text-sm">
                THE MOMENTS WE SHARED
              </p>
              <h2 className="font-display-jp mt-3 text-[clamp(1.55rem,3vw,2.3rem)] font-bold leading-[1.35] text-[#F4F0E8]">
                心に残る、あの日のハイライト。
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              {EVENT_HIGHLIGHTS.map((item) => (
                <article
                  key={item.cardNumber}
                  className="flex flex-col overflow-hidden rounded-sm border border-[#222F4A] bg-[#0D1526] transition-colors duration-200 hover:border-[#C9A45C]/55"
                >
                  <MomentArtwork type={item.visualType} />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="font-display-en text-xs tracking-[0.2em] text-[#E2C07A]">
                      {item.cardNumber}
                    </span>
                    <h3 className="font-display-en mt-2.5 text-xl font-semibold tracking-[0.06em] text-[#F4F0E8]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.9] text-[#C6CDD8] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 5. CAST SECTION (出演者紹介)                                       */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="cast"
          className="scroll-mt-16 border-b border-[#222F4A]/60 bg-[#070B14] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <p className="font-display-en text-xs tracking-[0.24em] text-[#E2C07A] sm:text-sm">
                SPECIAL GUEST &amp; PERSONALITY
              </p>
              <h2 className="font-display-jp mt-3 text-[clamp(1.55rem,3vw,2.3rem)] font-bold leading-[1.35] text-[#F4F0E8]">
                出演者紹介
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Commemorative studio portrait */}
              <div className="lg:col-span-5">
                <figure className="mx-auto max-w-sm lg:mx-0 lg:max-w-none">
                  <div className="overflow-hidden rounded-sm border border-[#263452] bg-[#0B1220] shadow-[0_20px_56px_rgba(0,0,0,0.45)]">
                    <ResilientImage
                      src={MEDIA_ASSETS.studioPortrait.src}
                      alt={MEDIA_ASSETS.studioPortrait.alt}
                      width={MEDIA_ASSETS.studioPortrait.width}
                      height={MEDIA_ASSETS.studioPortrait.height}
                      loading="lazy"
                      className="block h-auto w-full object-contain"
                      fallbackTitle="出演者記念写真"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs leading-relaxed text-[#9BA5B4]">
                    ゆめのたね放送局スタジオにて撮影
                    <span className="mx-1.5 text-[#5C6B84]" aria-hidden="true">
                      ／
                    </span>
                    後列左から蒲谷真美氏、土佐嘉胤氏、前列に北澤光弘
                  </figcaption>
                </figure>
              </div>

              {/* Clean hairline-divided profiles — strictly factual copy only */}
              <div className="divide-y divide-[#222F4A] border-t border-b border-[#222F4A] lg:col-span-7">
                {CAST_MEMBERS.map((member) => (
                  <article key={member.name} className="py-8 first:pt-6 last:pb-6 sm:py-9">
                    <p
                      className={`font-display-en text-xs font-semibold tracking-[0.22em] ${
                        member.role === 'GUEST' ? 'text-[#E2C07A]' : 'text-[#C6CDD8]'
                      }`}
                    >
                      {member.role}
                    </p>
                    <h3 className="font-display-jp mt-2 text-2xl font-bold tracking-[0.08em] text-[#F4F0E8]">
                      {member.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-[1.9] text-[#C6CDD8] sm:text-base">
                      {member.description}
                    </p>
                    {member.socialLinks && member.socialLinks.length > 0 && (
                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                        {member.socialLinks.map((social) => (
                          <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name}の${social.label}を新しいタブで開く`}
                            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap border-b border-[#263452] pb-0.5 text-sm font-medium text-[#E2C07A] transition-colors duration-200 hover:border-[#E2C07A] hover:text-[#F4F0E8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
                          >
                            {social.id === 'instagram' && (
                              <Instagram className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                            )}
                            {social.id === 'threads' && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                                className="h-4 w-4 text-[#C9A45C]"
                              >
                                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
                              </svg>
                            )}
                            {social.id === 'x' && (
                              <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-[#C9A45C]"
                              >
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                              </svg>
                            )}
                            <span>{social.label}</span>
                            <ExternalLink className="h-3 w-3 text-[#9BA5B4]" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 6. PROGRAM INTRODUCTION (番組紹介 — Warm Ivory Editorial Band)     */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="program"
          className="scroll-mt-16 bg-[#F4EFE6] py-20 text-[#121824] sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="font-display-en text-xs font-semibold tracking-[0.26em] text-[#7C5C1E] sm:text-sm">
                LOCAL WONDER PEOPLE
              </p>
              <h2 className="font-display-jp mt-3 text-[clamp(1.45rem,2.9vw,2.15rem)] font-bold leading-[1.45] text-[#121824]">
                あなたの得意ごとは地域の宝。
                <br className="sm:hidden" />
                つながるまち創り企画作戦室。
              </h2>
            </div>

            {/* Broadcast spec ledger */}
            <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-1 divide-y divide-[#121824]/15 border-t border-b border-[#121824]/20 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:px-4">
                <dt className="text-xs tracking-[0.12em] text-[#6B5A3A]">番組名</dt>
                <dd className="font-display-jp mt-1.5 text-sm font-bold text-[#121824]">
                  『ローカル・ワンダー・ピープル』
                </dd>
              </div>
              <div className="py-4 sm:px-4">
                <dt className="text-xs tracking-[0.12em] text-[#6B5A3A]">放送局</dt>
                <dd className="font-display-jp mt-1.5 text-sm font-bold text-[#121824]">
                  ゆめのたね放送局
                </dd>
              </div>
              <div className="py-4 sm:px-4">
                <dt className="text-xs tracking-[0.12em] text-[#6B5A3A]">放送日時</dt>
                <dd className="tabular-nums mt-1.5 text-sm font-bold text-[#121824]">
                  毎週木曜日 18:00〜18:30
                </dd>
              </div>
            </dl>

            {/* Concept prose */}
            <div className="mx-auto mt-12 max-w-3xl space-y-6 text-[15px] leading-[2] text-[#2A3342] sm:text-base">
              <p>
                “Well-being（ウェル・ビーイング）”をテーマに、ご縁でつながった地域で活躍されている方をゲストに迎え、それぞれの想いや活動を語り合う番組です。
              </p>
              <p>
                地域社会の課題を、みんなで楽しみながら考え、行動につなげていく私設まちづくりの企画作戦室でもあります。
              </p>
              <p>
                コミュニティカフェ、商店街でのマルシェや食育、コミュニティ農園、子育て、介護など、さまざまな地域活動に取り組む人たちの声を紹介します。
              </p>
            </div>

            {/* Guiding principles */}
            <div className="mt-14 border-t border-[#121824]/15 pt-12">
              <h3 className="text-center text-xs font-bold tracking-[0.18em] text-[#7C5C1E]">
                番組が大切にしている考え方
              </h3>
              <ol className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {PROGRAM_PRINCIPLES.map((principle) => (
                  <li
                    key={principle.index}
                    className="flex flex-col border-t border-[#7C5C1E]/40 pt-4"
                  >
                    <span className="font-display-en tabular-nums text-sm font-semibold tracking-[0.18em] text-[#8E1C24]">
                      {principle.index}
                    </span>
                    <p className="font-display-jp mt-2 text-lg font-bold leading-snug text-[#121824]">
                      「{principle.text}」
                    </p>
                  </li>
                ))}
              </ol>

              <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-[1.95] text-[#2A3342] sm:text-base">
                まずは制度に頼り切らず、自分たちで取り組んでみる。
                <br className="hidden sm:inline" />
                みんなでみんなを活かし合う地域社会の仕組みづくりを目指しています。
              </p>
            </div>

            {/* Closing philosophy message */}
            <div className="mx-auto mt-14 max-w-2xl border-t border-[#121824]/20 pt-10 text-center">
              <p className="font-display-jp text-lg font-semibold leading-[1.95] text-[#121824] sm:text-xl">
                「あなたの得意なことが、誰かの力になるかもしれない。
                <br />
                この番組が、新しい出会いや活動を始めるきっかけになりますように。」
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 7. SNS & PROGRAM INFO (SNS・番組情報)                              */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="connect"
          className="scroll-mt-16 border-b border-[#222F4A]/60 bg-[#0B1220] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <p className="font-display-en text-xs tracking-[0.26em] text-[#E2C07A] sm:text-sm">
              CONNECT WITH THE PROGRAM
            </p>
            <p className="font-display-jp mt-4 text-xl font-bold text-[#F4F0E8] sm:text-2xl">
              『ローカル・ワンダー・ピープル』
            </p>
            <p className="tabular-nums mt-1.5 text-sm tracking-wide text-[#C6CDD8]">
              毎週木曜日 18:00〜18:30
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-sm border border-[#263452] bg-[#0E172A] px-6 py-3 text-sm font-medium text-[#F4F0E8] transition-colors duration-200 hover:border-[#C9A45C] hover:text-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A] sm:min-w-[230px]"
                >
                  {link.id === 'instagram' ? (
                    <Instagram className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  ) : (
                    <Facebook className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  )}
                  <span className="font-semibold">{link.label}</span>
                  <span className="text-xs text-[#9BA5B4]">{link.handle}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#9BA5B4]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* 8. CLOSING CTA SECTION (クロージング・CTA)                         */}
        {/* ---------------------------------------------------------------- */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#070B14] to-[#04060C] py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(158,31,40,0.18),transparent_65%)]"
          />
          <SoundwaveHorizon className="absolute inset-x-0 bottom-0 h-32 w-full opacity-40" />

          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display-jp text-[clamp(1.6rem,3.4vw,2.45rem)] font-bold leading-[1.4] text-[#F4F0E8]">
              あの日、会場にいた人も。
              <br className="sm:hidden" />
              来られなかった人も。
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.95] text-[#C6CDD8] sm:text-base">
              会場に足を運んでくださった方はもちろん、残念ながら来られなかった方も。
              <br className="hidden sm:inline" />
              ラジオを通して、日台交流フェスタの熱気と、そこに生まれた人と人とのつながりを、ぜひもう一度お楽しみください。
            </p>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => handleNavigate('archive-vol1')}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#C9A45C] px-7 py-3.5 text-sm font-bold tracking-wider text-[#070B14] transition-colors duration-200 hover:bg-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
              >
                <Headphones className="h-4 w-4" aria-hidden="true" />
                <span>音声アーカイブ Vol.1 を聴く</span>
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('archive-vol2')}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border border-[#C9A45C] bg-transparent px-7 py-3.5 text-sm font-bold tracking-wider text-[#E2C07A] transition-colors duration-200 hover:bg-[#C9A45C] hover:text-[#070B14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
              >
                <Headphones className="h-4 w-4" aria-hidden="true" />
                <span>音声アーカイブ Vol.2 を聴く</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#222F4A]/60 bg-[#04060C] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="text-xs leading-relaxed text-[#9BA5B4]">
            <p className="font-display-jp text-sm font-semibold text-[#F4F0E8]">
              ゆめのたね放送局『ローカル・ワンダー・ピープル』
            </p>
            <p className="mt-1 tabular-nums">
              2026.10.11 日台交流フェスタ 振り返り特別アーカイブ
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleNavigate('top')}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#C6CDD8] transition-colors hover:text-[#E2C07A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2C07A]"
          >
            <span>ページの先頭へ戻る</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}
