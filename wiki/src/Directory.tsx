import {
  ArchiveBoxIcon, ArrowRightIcon, BranchIcon, CalendarDaysIcon, ChevronRightIcon,
  FourPointStarIcon, GiftIcon, PuzzlePieceIcon, SparklesIcon, UserCircleIcon,
} from '../../components/shared/Icons';
import { CATEGORIES, STORIES } from './categories';
import { features } from './features';
import { DIRECTORY, SITE_NAME, TOPICS, groupPath } from './pages.mjs';
import type { Group, GroupSummary, Listing } from './types';

const topicIcons = {
  character: <UserCircleIcon />, squad: <BranchIcon />, organization: <ArchiveBoxIcon />,
  event: <CalendarDaysIcon />, location: <FourPointStarIcon />, item: <GiftIcon />,
  concept: <PuzzlePieceIcon />, faction_or_species: <SparklesIcon />,
} satisfies Record<keyof typeof TOPICS, React.ReactNode>;

function CategoryCard({ group, compact }: { group: GroupSummary; compact: boolean }) {
  const { key, count } = group;
  const story = STORIES[key];
  return (
    <a href={groupPath(key)} className={compact ? 'category-entry' : 'category-card'}>
      <span className="category-face">
        {story && <span className="category-roman">{story.roman}</span>}
        {!compact && (
          <span className="category-symbol" aria-hidden>
            {story ? story.icon : topicIcons[key as keyof typeof TOPICS]}
          </span>
        )}
        <span className="category-name">{CATEGORIES[key]}</span>
        <small>{compact ? count : `${count}개 문서`}</small>
      </span>
    </a>
  );
}

function CategoryGroups({ groups, compact = false }: { groups: GroupSummary[]; compact?: boolean }) {
  return [true, false].map(story => {
    const subset = groups.filter(group => !!STORIES[group.key] === story);
    if (!subset.length) return null;
    const label = story ? '스토리' : '인물·설정';
    return (
      <section className="category-group" id={story ? 'stories' : 'topics'} key={label}>
        <h2>
          {label}
          {features.groupTotals && <small>{subset.reduce((total, group) => total + group.count, 0)}</small>}
        </h2>
        <div className={compact ? 'category-index' : 'category-grid'}>
          {subset.map(group => <CategoryCard key={group.key} group={group} compact={compact} />)}
        </div>
      </section>
    );
  });
}

function Listings({ items }: { items: Listing[] }) {
  if (!items.length) return <p className="empty">아직 문서가 없습니다.</p>;
  return (
    <ul className="article-list">
      {items.map(({ title, path, aliases, updated }) => (
        <li key={path}>
          <a href={path}>{title}{!!aliases?.length && <span> ({aliases.join(' · ')})</span>}</a>
          <time dateTime={updated}>{updated}</time>
        </li>
      ))}
    </ul>
  );
}

export function Home({ groups }: { groups: GroupSummary[] }) {
  return (
    <>
      <div className="directory-heading">
        <h1>{SITE_NAME}</h1>
        <a href={DIRECTORY}>문서 목록<ArrowRightIcon aria-hidden /></a>
      </div>
      <CategoryGroups groups={groups} />
    </>
  );
}

export function Directory({ groups }: { groups: Group[] }) {
  return (
    <>
      <h1>문서 목록</h1>
      <CategoryGroups compact groups={groups} />
      <div className="list-groups">
        {groups.filter(group => group.count).map(({ key, count, items }) => (
          <section id={key} key={key}>
            <h2><a href={groupPath(key)}>{CATEGORIES[key]}<ChevronRightIcon aria-hidden /></a><small>{count}</small></h2>
            <Listings items={items} />
          </section>
        ))}
      </div>
    </>
  );
}

export function CategoryView({ group }: { group: Group }) {
  const { key, count, items } = group;
  const story = STORIES[key];
  return (
    <>
      {features.categoryTrail && (
        <nav className="category-trail" aria-label="분류">
          <a href={DIRECTORY}>문서 목록</a><ChevronRightIcon aria-hidden />
          <a href={DIRECTORY + (story ? '#stories' : '#topics')}>{story ? '스토리' : '인물·설정'}</a>
        </nav>
      )}
      <div className="category-heading">
        {story && <span className="category-roman">{story.roman}</span>}
        <h1>{CATEGORIES[key]}</h1><small>{count}</small>
      </div>
      <Listings items={items} />
    </>
  );
}
