import { useCallback, useEffect, useState } from "react";
import axios from "axios";

const URL = "/holiday-api/B090041/openapi/service/SpcdeInfoService/getRestDeInfo";

export const toDate = (s) => {            
  const n = String(s).replaceAll("-", "");
  return new Date(+n.slice(0, 4), +n.slice(4, 6) - 1, +n.slice(6, 8));
};
export const getDDay = (date) => {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return Math.round((date - t) / 86400000);
};

async function fetchYear(year) {
  const res = await axios.get(URL, {
    params: { serviceKey: import.meta.env.VITE_HOLIDAY_KEY, solYear: year, numOfRows: 100, _type: "json" },
  });
  const header = res.data?.response?.header;
  if (!header) throw new Error("인증키를 확인해 주세요");
  if (header.resultCode !== "00") throw new Error(header.resultMsg);
  const item = res.data.response.body?.items?.item;
  if (!item) return [];
  return Array.isArray(item) ? item : [item];
}

export default function useHolidays() {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const y = new Date().getFullYear();
      const items = [...(await fetchYear(y)), ...(await fetchYear(y + 1))];
      setHolidays(
        items
          .filter((it) => it.isHoliday === "Y")
          .map((it) => ({ name: it.dateName, date: toDate(it.locdate) }))
          .map((h) => ({ ...h, dDay: getDDay(h.date) }))
          .filter((h) => h.dDay >= 0)
          .sort((a, b) => a.date - b.date)
      );
    } catch (e) {
      setError(e.message || "공휴일 로딩 실패");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  return { holidays, loading, error, retry: load };
}