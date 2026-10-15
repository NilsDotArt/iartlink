import {fetchExhibition} from '@/lib/artworks';
import {fetchMarketplace} from '@/lib/portfolio';
export async function collectorArt(){const [e,p]=await Promise.all([fetchExhibition(),fetchMarketplace()]);return [...e.artworks.map(w=>({...w,source:'exhibition' as const,artist:e.submissions.find(s=>s.id===w.submission_id)?.artist_name??''})),...p.works.map(w=>({...w,source:'portfolio' as const,artist:p.profiles.find(s=>s.user_id===w.user_id)?.display_name??''}))];}
