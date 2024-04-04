import Header from "components/header";
import { Header_JobId } from "constants/services";
import { HeaderDto } from "dto/Header.dto";
import { requestFunction } from "services/functions";

import { useMutation } from "@tanstack/react-query";

const OpgUploader = () => {
  const {
    mutate: headerMutate,
    isPending: headerPending,
    isError: headerError,
  } = useMutation({
    mutationKey: ["postUserData", Header_JobId],
    mutationFn: (dataInfo: HeaderDto) =>
      requestFunction(Header_JobId, dataInfo),
  });

  return (
    <div className="w-full">
      <Header
        mutate={headerMutate}
        pending={headerPending}
        error={headerError}
      />
    </div>
  );
};

export default OpgUploader;
