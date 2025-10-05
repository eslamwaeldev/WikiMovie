export interface Props {
  desc: string;
  value: string;
}

const InfoEntry = ({ desc, value }: Props) => {
  return (
    <div className="flex gap-2 items-center">
      <p className="text-sm/5">{desc}: </p>
      <p className="text-xl font-title">{value}</p>
    </div>
  );
};

export default InfoEntry;
