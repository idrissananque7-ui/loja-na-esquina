import { useAppData } from '../../context/AppDataContext';
import { HomeScreen } from '../../screens/homescreen';
export default function DashboardRoute() {
 const { data } = useAppData();
 return <HomeScreen produtos={data.produtos} vendas={data.vendas} />;
}