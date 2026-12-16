import type { GroupRank } from '@/types/rank'
import { cn } from '@/utils/cn'

import { formatRank } from '../format'

type Props = {
  groups: GroupRank[]
  myGroup: string | null
}

/** Groups from 4th place down; the user's own group is the white row. */
export function RankTable({ groups, myGroup }: Props) {
  if (groups.length === 0) return null

  return (
    <table className="w-full table-fixed bg-bg-base text-left">
      <thead className="font-card text-sm leading-[1.2] font-medium text-text-secondary">
        <tr>
          <th scope="col" className="w-16 py-3 text-center min-[390px]:w-[82px]">
            อันดับ
          </th>
          <th scope="col" className="px-3 py-3 min-[390px]:px-6">
            กลุ่ม
          </th>
          <th scope="col" className="w-24 py-3 text-center min-[390px]:w-[111px]">
            สมาชิก (คน)
          </th>
        </tr>
      </thead>
      <tbody className="font-display leading-[1.2]">
        {groups.map((item) => {
          const isMine = item.group === myGroup
          return (
            <tr
              key={item.group}
              aria-current={isMine ? 'true' : undefined}
              className={cn(isMine ? 'bg-white text-bg-base' : 'text-white')}
            >
              <td
                className={cn(
                  'py-3 text-center text-xl font-bold',
                  isMine ? 'text-brand-red-ink' : 'text-text-secondary',
                )}
              >
                {formatRank(item)}
              </td>
              <td className="truncate px-3 py-3 text-xl font-medium min-[390px]:px-6">
                Group {item.group}
              </td>
              <td className="py-3 text-center text-[28px] font-bold">{item.members}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
