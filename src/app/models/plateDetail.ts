import { PlateOwner } from './enums/plateOwner';

export class PlateDetail {
  public formattedRegistration: string;
  public registrationString: string;
  public owner: PlateOwner;
  public style: string;
  public issueMonth: string;
  public issueYear: string;
  public issueRegion: string;
  public platexPrice: number; // minor
}
